'use client';

import { createContext, useContext } from 'react';

export type Era = '1950s' | 'modern';
export type ModernPalette =
  | 'indigo'
  | 'sky'
  | 'emerald'
  | 'violet'
  | 'crimson'
  | 'amber';

export interface EraContextType {
  era: Era;
  modernPalette: ModernPalette;
  isTransitioning: boolean;
  targetEra: Era | null;
  toggleEra: () => void;
  setModernPalette: (palette: ModernPalette) => void;
}

export const EraContext = createContext<EraContextType>({
  era: '1950s',
  modernPalette: 'indigo',
  isTransitioning: false,
  targetEra: null,
  toggleEra: () => {},
  setModernPalette: () => {},
});

export function useEra() {
  const context = useContext(EraContext);
  if (!context) {
    throw new Error('useEra must be used within an EraProvider');
  }
  return context;
}
