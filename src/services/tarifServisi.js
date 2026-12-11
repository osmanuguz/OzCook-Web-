// OzCook Türkçe Tarif API İstemcisi (TheMealDB ve çeviri katmanı tamamen kaldırıldı)
const API_BASE =
  import.meta.env.VITE_OZCOOK_API_URL || 'http://localhost:3050/api/v1';
const ONBELLEK_ANAHTARI = 'ozcook_tr_api_cache_v5';
const STATIK_YEDEK_URL = '/data/tarifler.json';

let bellekTarifler = null;
let devamEdenIstek = null;

function trKucuk(metin) {
  return String(metin || '')
    .replace(/İ/g, 'i')
    .replace(/I/g, 'ı')
    .toLowerCase()
    .trim();
}

function apiTarifiNormalizeEt(item) {
  return {
    id: String(item.id || ''),
    slug: String(item.slug || ''),
    baslik: String(item.baslik || 'İsimsiz Tarif'),
    kategori: String(item.kategori || 'Ana Yemek'),
    zorluk: String(item.zorluk || 'Orta'),
    pisirilisSekli: String(item.pisirilisSekli || 'Ocak'),
    sureDk: Number(item.sureDk) || 30,
    porsiyon: Number(item.porsiyon) || 4,
    gorselUrl: String(item.gorselUrl || ''),
    videoUrl: String(item.videoUrl || ''),
    besinDegerleri: {
      kalori: Number(item.besinDegerleri?.kalori) || 320,
      protein: Number(item.besinDegerleri?.protein) || 14,
      karbonhidrat: Number(item.besinDegerleri?.karbonhidrat) || 34,
      yag: Number(item.besinDegerleri?.yag) || 14,
    },
    malzemeler: Array.isArray(item.malzemeler)
      ? item.malzemeler.map((m) => ({
          ad: String(m.ad || ''),
          miktar: String(m.miktar || ''),
        }))
      : [],
    etiketler: Array.isArray(item.etiketler) ? item.etiketler : [],
    yapilis: Array.isArray(item.yapilis) ? item.yapilis : [],
    kaynak: String(item.kaynak || 'ozcook-tr'),
  };
}

export const tarifServisi = {
  kategoriEslestiMi(tarif, seciliKategori) {
    if (!seciliKategori || seciliKategori === 'Tümü') return true;
    const kat = trKucuk(tarif.kategori);
    const secili = trKucuk(seciliKategori);

    if (secili === 'kahvaltılık' || secili === 'kahvaltilik') {
      return kat.includes('kahvalt');
    }
    if (secili === 'salata') {
      return kat.includes('salata') || kat.includes('meze');
    }
    if (secili === 'tatlı' || secili === 'tatli') {
      return kat.includes('tatl');
    }
    if (secili === 'çorba' || secili === 'corba') {
      return kat.includes('çorba') || kat.includes('corba');
    }
    if (secili === 'ana yemek') {
      return kat.includes('ana yemek') || kat.includes('pilav') || kat.includes('hamur');
    }
    return kat.includes(secili);
  },

  async tumTarifleriGetir({ zorlaYenile = false } = {}) {
    if (!zorlaYenile && bellekTarifler?.length) {
      return bellekTarifler;
    }

    if (!zorlaYenile) {
      try {
        const kayitli = localStorage.getItem(ONBELLEK_ANAHTARI);
        if (kayitli) {
          const parsed = JSON.parse(kayitli);
          if (Array.isArray(parsed) && parsed.length > 0) {
            bellekTarifler = parsed;
            return parsed;
          }
        }
      } catch {}
    }

    if (!zorlaYenile && devamEdenIstek) {
      return devamEdenIstek;
    }

    devamEdenIstek = (async () => {
      const harita = new Map();

      // 1) Yerel / özel OzCook Türkçe Tarif API erişilebilirse oradan çek
      const isLocalHost =
        typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

      if (import.meta.env.VITE_OZCOOK_API_URL || isLocalHost) {
        const sayfalar = [1, 2, 3, 4, 5, 6, 7, 8, 9];
        await Promise.all(
          sayfalar.map(async (sayfa) => {
            try {
              const res = await fetch(
                `${API_BASE}/tarifler?sayfa=${sayfa}&limit=100`
              );
              if (res.ok) {
                const data = await res.json();
                for (const item of data?.tarifler || []) {
                  const t = apiTarifiNormalizeEt(item);
                  if (t.id) harita.set(t.id, t);
                }
              }
            } catch {}
          })
        );
      }

      // 2) Vercel / canlı ortamda veya yerel API kapalıysa statik 805 tariflik CDN paketinden yükle
      if (harita.size === 0) {
        try {
          const res = await fetch(STATIK_YEDEK_URL);
          if (res.ok) {
            const data = await res.json();
            for (const item of Array.isArray(data) ? data : []) {
              const t = apiTarifiNormalizeEt(item);
              if (t.id) harita.set(t.id, t);
            }
          }
        } catch {}
      }

      const liste = Array.from(harita.values());
      if (liste.length > 0) {
        bellekTarifler = liste;
        try {
          localStorage.setItem(ONBELLEK_ANAHTARI, JSON.stringify(liste));
        } catch {}
      }
      return liste;
    })();

    try {
      return await devamEdenIstek;
    } finally {
      devamEdenIstek = null;
    }
  },

  async tarifAra(sorgu) {
    const temiz = (sorgu || '').trim();
    if (!temiz) return this.tumTarifleriGetir();

    try {
      // Tüm 3.348+ Türkçe tarifte + yoksa otomatik AI hibrit üretiminde arar
      const res = await fetch(
        `${API_BASE}/tarifler?q=${encodeURIComponent(temiz)}&limit=60`
      );
      if (res.ok) {
        const data = await res.json();
        const liste = (data?.tarifler || []).map(apiTarifiNormalizeEt);
        if (liste.length > 0) return liste;
      }
    } catch {}

    // API erişilemezse önbellekten yerel Türkçe arama
    const tumu = await this.tumTarifleriGetir();
    const kucuk = trKucuk(temiz);
    return tumu.filter(
      (t) =>
        trKucuk(t.baslik).includes(kucuk) ||
        trKucuk(t.kategori).includes(kucuk) ||
        t.etiketler.some((e) => trKucuk(e).includes(kucuk))
    );
  },

  async malzemeyleAra(malzemeler, limit = 30) {
    const metin = Array.isArray(malzemeler) ? malzemeler.join(',') : String(malzemeler || '');
    if (!metin.trim()) return [];
    try {
      const res = await fetch(
        `${API_BASE}/tarifler/malzemeyle-ara?malzemeler=${encodeURIComponent(metin)}&limit=${limit}`
      );
      if (res.ok) {
        const data = await res.json();
        return (data?.tarifler || []).map(apiTarifiNormalizeEt);
      }
    } catch {}
    return [];
  },

  async detayGetir(id) {
    if (!id) return null;
    try {
      const res = await fetch(`${API_BASE}/tarifler/${encodeURIComponent(id)}`);
      if (!res.ok) return null;
      const data = await res.json();
      return data?.id ? apiTarifiNormalizeEt(data) : null;
    } catch {
      return null;
    }
  },
};
