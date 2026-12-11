import type { ModernPalette } from './era-context';

export interface PaletteTokens {
  id: ModernPalette;
  label: string;
  swatch: string;
  bgHex: string;
  cardHex: string;
  primaryRgb: string;
  lightRgb: string;
  secondaryRgb: string;
  deepRgb: string;
}

export const MODERN_PALETTES: Record<ModernPalette, PaletteTokens> = {
  indigo: {
    id: 'indigo',
    label: 'Midnight Indigo',
    swatch: '#6366f1',
    bgHex: '#04091e',
    cardHex: '#1e1b4b',
    primaryRgb: '99, 102, 241',
    lightRgb: '165, 180, 252',
    secondaryRgb: '56, 189, 248',
    deepRgb: '55, 48, 163',
  },
  sky: {
    id: 'sky',
    label: 'Arctic Sky',
    swatch: '#38bdf8',
    bgHex: '#082038',
    cardHex: '#0c4a6e',
    primaryRgb: '56, 189, 248',
    lightRgb: '186, 230, 253',
    secondaryRgb: '103, 232, 249',
    deepRgb: '14, 116, 144',
  },
  emerald: {
    id: 'emerald',
    label: 'Mint Horizon',
    swatch: '#34d399',
    bgHex: '#06281e',
    cardHex: '#065f46',
    primaryRgb: '52, 211, 153',
    lightRgb: '167, 243, 208',
    secondaryRgb: '94, 234, 212',
    deepRgb: '6, 95, 70',
  },
  violet: {
    id: 'violet',
    label: 'Electric Lavender',
    swatch: '#c084fc',
    bgHex: '#190c33',
    cardHex: '#4c1d95',
    primaryRgb: '192, 132, 252',
    lightRgb: '233, 213, 255',
    secondaryRgb: '244, 114, 182',
    deepRgb: '107, 33, 168',
  },
  crimson: {
    id: 'crimson',
    label: 'Rose Quartz',
    swatch: '#fb7185',
    bgHex: '#240814',
    cardHex: '#881337',
    primaryRgb: '251, 113, 133',
    lightRgb: '254, 205, 211',
    secondaryRgb: '253, 186, 116',
    deepRgb: '159, 18, 57',
  },
  amber: {
    id: 'amber',
    label: 'Solar Gold',
    swatch: '#fbbf24',
    bgHex: '#211405',
    cardHex: '#78350f',
    primaryRgb: '251, 191, 36',
    lightRgb: '254, 240, 138',
    secondaryRgb: '253, 186, 116',
    deepRgb: '146, 64, 14',
  },
};

export const MODERN_PALETTE_LIST: PaletteTokens[] = [
  MODERN_PALETTES.indigo,
  MODERN_PALETTES.sky,
  MODERN_PALETTES.emerald,
  MODERN_PALETTES.violet,
  MODERN_PALETTES.crimson,
  MODERN_PALETTES.amber,
];
