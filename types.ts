
export enum PageFormat {
  SPLASH = 'SPLASH',
  A4 = 'A4',
  A3 = 'A3',
  P45x61 = 'P45x61',
  P61x90 = 'P61x90'
}

export enum DesignModel {
  OFERTA = 'OFERTA',
  APROVEITE = 'APROVEITE',
  HORTIFRUTI = 'HORTIFRUTI'
}

export interface OfferItem {
  id: string;
  productName: string;
  nameUpperCase: boolean;
  description: string;
  descUpperCase: boolean;
  price: string;
  unit: string;
  quantity: number;
}

export interface SavedBatch {
  id: string;
  name: string;
  timestamp: number;
  offers: OfferItem[];
}

export interface FormatConfig {
  label: string;
  width: number; // mm
  height: number; // mm
}

export const FORMAT_DATA: Record<PageFormat, FormatConfig> = {
  [PageFormat.SPLASH]: { label: 'Splash (21 x 24 cm)', width: 210, height: 240 },
  [PageFormat.A4]: { label: 'Placa A4 (21 x 29,7 cm)', width: 210, height: 297 },
  [PageFormat.A3]: { label: 'Placa A3 (29,7 x 42 cm)', width: 297, height: 420 },
  [PageFormat.P45x61]: { label: 'Placa G (45 x 61 cm)', width: 450, height: 610 },
  [PageFormat.P61x90]: { label: 'Placa GG (61 x 90 cm)', width: 610, height: 900 },
};
