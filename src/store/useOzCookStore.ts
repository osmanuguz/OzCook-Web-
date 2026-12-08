import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { OzCookModu } from '../types/tarif';

interface OzCookState {
  seciliKategori: string;
  aramaMetni: string;
  aktifMod: OzCookModu;
  kaloriHedefi: number;
  dolapMalzemeleri: string[];
  setSeciliKategori: (kategori: string) => void;
  setAramaMetni: (metin: string) => void;
  setAktifMod: (mod: OzCookModu) => void;
  setKaloriHedefi: (kalori: number) => void;
  malzemeEkle: (malzeme: string) => void;
  malzemeSil: (malzeme: string) => void;
  filtreleriSifirla: () => void;
}

export const useOzCookStore = create<OzCookState>()(
  persist(
    (set) => ({
      seciliKategori: 'Tümü',
      aramaMetni: '',
      aktifMod: 'Genel',
      kaloriHedefi: 2000,
      dolapMalzemeleri: ['domates', 'biber', 'yumurta'],
      setSeciliKategori: (seciliKategori) => set({ seciliKategori }),
      setAramaMetni: (aramaMetni) => set({ aramaMetni }),
      setAktifMod: (aktifMod) => set({ aktifMod }),
      setKaloriHedefi: (kaloriHedefi) =>
        set({ kaloriHedefi: Math.min(Math.max(kaloriHedefi, 1000), 5000) }),
      malzemeEkle: (malzeme) =>
        set((state) => {
          const temiz = malzeme.trim().toLowerCase();
          if (!temiz || state.dolapMalzemeleri.includes(temiz)) return state;
          return { dolapMalzemeleri: [...state.dolapMalzemeleri, temiz] };
        }),
      malzemeSil: (malzeme) =>
        set((state) => ({
          dolapMalzemeleri: state.dolapMalzemeleri.filter((m) => m !== malzeme),
        })),
      filtreleriSifirla: () =>
        set({ seciliKategori: 'Tümü', aramaMetni: '' }),
    }),
    {
      name: 'ozcook-ui-store-v1',
    }
  )
);
