import { describe, it, expect, beforeEach } from 'vitest';
import { useOzCookStore } from '../store/useOzCookStore';
import { kaloriHedefSchema, malzemeEkleSchema } from '../schemas/ozcookSchemas';
import { tarifServisi } from '../services/tarifServisi.js';

describe('OzCook Zustand Store', () => {
  beforeEach(() => {
    useOzCookStore.getState().filtreleriSifirla();
    useOzCookStore.getState().setAktifMod('Genel');
  });

  it('kategori, arama ve dolap malzemelerini günceller', () => {
    const store = useOzCookStore.getState();
    store.setSeciliKategori('Tatlı');
    store.setAramaMetni('künefe');
    store.malzemeEkle('Patates');

    expect(useOzCookStore.getState().seciliKategori).toBe('Tatlı');
    expect(useOzCookStore.getState().aramaMetni).toBe('künefe');
    expect(useOzCookStore.getState().dolapMalzemeleri).toContain('patates');

    store.malzemeSil('patates');
    expect(useOzCookStore.getState().dolapMalzemeleri).not.toContain('patates');
  });
});

describe('OzCook Zod Şemaları', () => {
  it('geçersiz kalori hedefini reddeder, geçerliyi kabul eder', () => {
    const hatali = kaloriHedefSchema.safeParse({ kaloriHedefi: 400, mod: 'OzFit' });
    expect(hatali.success).toBe(false);

    const gecerli = kaloriHedefSchema.safeParse({ kaloriHedefi: 2100, mod: 'OzFit' });
    expect(gecerli.success).toBe(true);
  });

  it('malzeme adı doğrulaması yapar', () => {
    expect(malzemeEkleSchema.safeParse({ malzeme: 'a' }).success).toBe(false);
    expect(malzemeEkleSchema.safeParse({ malzeme: 'Zeytinyağı' }).success).toBe(true);
  });
});

describe('tarifServisi.kategoriEslestiMi', () => {
  it('Türkçe kategorileri doğru eşleştirir', () => {
    expect(tarifServisi.kategoriEslestiMi({ kategori: 'Tatlı' }, 'Tatlı')).toBe(true);
    expect(tarifServisi.kategoriEslestiMi({ kategori: 'Salata & Meze' }, 'Salata')).toBe(true);
    expect(tarifServisi.kategoriEslestiMi({ kategori: 'Çorba' }, 'Tatlı')).toBe(false);
  });
});
