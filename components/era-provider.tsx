'use client';

import React, { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { Era, EraContext, ModernPalette } from '@/lib/era-context';
import { MODERN_PALETTES } from '@/lib/modern-palettes';
import { detectLowEndDevice } from '@/lib/perf';

const TvTransition = dynamic(
  () => import('./tv-transition').then((m) => m.TvTransition),
  { ssr: false }
);

export function EraProvider({ children }: { children: React.ReactNode }) {
  const [era, setEra] = useState<Era>('1950s');
  const [modernPalette, setModernPalette] = useState<ModernPalette>('indigo');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [targetEra, setTargetEra] = useState<Era | null>(null);

  const toggleEra = useCallback(() => {
    if (isTransitioning) return;

    const nextEra = era === '1950s' ? 'modern' : '1950s';

    // Only skip the TV overlay for explicit reduced-motion preference
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      setEra(nextEra);
      return;
    }

    setTargetEra(nextEra);
    setIsTransitioning(true);

    // Original timing: build up transition → swap era → hold → clear
    window.setTimeout(() => {
      setEra(nextEra);
      window.setTimeout(() => {
        setIsTransitioning(false);
        setTargetEra(null);
      }, 1200);
    }, 800);
  }, [era, isTransitioning]);

  useEffect(() => {
    const rootStyle = document.body.style;
    if (era === 'modern') {
      const palette = MODERN_PALETTES[modernPalette];
      document.body.classList.add('theme-modern');
      document.body.setAttribute('data-palette', modernPalette);
      rootStyle.backgroundColor = palette.bgHex;
      rootStyle.setProperty('--modern-bg', palette.bgHex);
      rootStyle.setProperty('--modern-surface', palette.bgHex);
      rootStyle.setProperty('--modern-rgb', palette.primaryRgb);
      rootStyle.setProperty('--modern-light-rgb', palette.lightRgb);
      rootStyle.setProperty('--modern-sec-rgb', palette.secondaryRgb);
      rootStyle.setProperty('--modern-deep-rgb', palette.deepRgb);
      rootStyle.setProperty('--color-black', palette.bgHex);
      rootStyle.setProperty('--color-zinc-950', palette.bgHex);
      rootStyle.setProperty('--color-zinc-900', palette.cardHex);
      rootStyle.setProperty('--modern-nav-a', `rgba(${palette.deepRgb}, 0.88)`);
      rootStyle.setProperty('--modern-nav-b', `${palette.bgHex}f2`);
    } else {
      document.body.classList.remove('theme-modern');
      document.body.removeAttribute('data-palette');
      rootStyle.backgroundColor = '';
      rootStyle.removeProperty('--modern-bg');
      rootStyle.removeProperty('--modern-surface');
      rootStyle.removeProperty('--modern-rgb');
      rootStyle.removeProperty('--modern-light-rgb');
      rootStyle.removeProperty('--modern-sec-rgb');
      rootStyle.removeProperty('--modern-deep-rgb');
      rootStyle.removeProperty('--color-black');
      rootStyle.removeProperty('--color-zinc-950');
      rootStyle.removeProperty('--color-zinc-900');
      rootStyle.removeProperty('--modern-nav-a');
      rootStyle.removeProperty('--modern-nav-b');
    }
  }, [era, modernPalette]);

  // Soften blur on weak hardware — does NOT kill the era transition UI
  useEffect(() => {
    const apply = () => {
      document.body.classList.toggle('perf-lite', detectLowEndDevice());
    };
    apply();
    const mq = window.matchMedia('(max-width: 900px)');
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const activePalette = MODERN_PALETTES[modernPalette];

  return (
    <EraContext.Provider
      value={{
        era,
        modernPalette,
        isTransitioning,
        targetEra,
        toggleEra,
        setModernPalette,
      }}
    >
      {era === 'modern' && (
        <div
          aria-hidden
          className="fixed inset-0 -z-10 pointer-events-none transform-gpu will-change-transform transition-colors duration-500"
          style={{
            background: `
              radial-gradient(ellipse 90% 55% at 50% 0%, rgba(${activePalette.deepRgb}, 0.65) 0%, transparent 60%),
              radial-gradient(ellipse 55% 45% at 10% 45%, rgba(${activePalette.deepRgb}, 0.5) 0%, transparent 65%),
              radial-gradient(ellipse 55% 45% at 90% 75%, rgba(${activePalette.deepRgb}, 0.45) 0%, transparent 65%),
              radial-gradient(ellipse 65% 45% at 50% 50%, rgba(${activePalette.primaryRgb}, 0.09) 0%, transparent 70%),
              ${activePalette.bgHex}
            `,
          }}
        />
      )}
      {children}
      {isTransitioning && <TvTransition />}
    </EraContext.Provider>
  );
}
