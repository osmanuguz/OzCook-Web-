export interface BesinDegerleri {
  kalori: number;
  protein: number;
  karbonhidrat: number;
  yag: number;
}

export interface Malzeme {
  ad: string;
  miktar: string;
}

export interface Tarif {
  id: string;
  slug: string;
  baslik: string;
  kategori: string;
  zorluk: 'Kolay' | 'Orta' | 'Zor' | string;
  pisirilisSekli: string;
  sureDk: number;
  porsiyon: number;
  gorselUrl: string;
  videoUrl: string;
  besinDegerleri: BesinDegerleri;
  malzemeler: Malzeme[];
  etiketler: string[];
  yapilis: string[];
  kaynak: string;
}

export type OzCookModu = 'Genel' | 'OzFit' | 'OzHealth' | 'KYK Yurt';

export interface ApiListeYanit<T> {
  toplam: number;
  sayfa: number;
  limit: number;
  toplamSayfa: number;
  tarifler: T[];
}
