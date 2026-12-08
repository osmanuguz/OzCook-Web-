import { useQuery } from '@tanstack/react-query';
import { tarifServisi } from '../services/tarifServisi.js';
import type { Tarif } from '../types/tarif';

export const TARIFLER_KEY = ['ozcook', 'tarifler'] as const;

export function useTarifler() {
  return useQuery<Tarif[]>({
    queryKey: TARIFLER_KEY,
    queryFn: () => tarifServisi.tumTarifleriGetir(),
  });
}

export function useTarifArama(sorgu: string) {
  const temiz = sorgu.trim();
  return useQuery<Tarif[]>({
    queryKey: [...TARIFLER_KEY, 'ara', temiz],
    queryFn: () => tarifServisi.tarifAra(temiz),
    enabled: temiz.length >= 2,
  });
}

export function useMalzemeyleTarifAra(malzemeler: string[]) {
  const anahtar = malzemeler.map((m) => m.trim().toLowerCase()).sort().join(',');
  return useQuery<Tarif[]>({
    queryKey: [...TARIFLER_KEY, 'malzeme', anahtar],
    queryFn: () => tarifServisi.malzemeyleAra(malzemeler),
    enabled: malzemeler.length > 0,
  });
}
