'use client';

import { useEffect, useRef, useState } from 'react';
import { Palette, Tv } from 'lucide-react';
import { useEra } from '@/lib/era-context';
import { MODERN_PALETTE_LIST, MODERN_PALETTES } from '@/lib/modern-palettes';

export function EraToggle() {
  const { era, modernPalette, setModernPalette, toggleEra, isTransitioning } = useEra();
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const paletteRef = useRef<HTMLDivElement>(null);
  const isModern = era === 'modern';
  const activeTokens = MODERN_PALETTES[modernPalette];

  useEffect(() => {
    if (!isPaletteOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (paletteRef.current && !paletteRef.current.contains(e.target as Node)) {
        setIsPaletteOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPaletteOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPaletteOpen]);

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:-translate-x-0 md:left-auto md:right-10 z-50 flex items-center gap-2.5">
      {/* Compact Palette Trigger + Popover (Modern Era only) */}
      {isModern && (
        <div ref={paletteRef} className="relative">
          {isPaletteOpen && (
            <div
              role="group"
              aria-label="Modern era color palette"
              className="absolute bottom-full mb-3 left-0 md:left-auto md:right-0 flex items-center gap-2.5 px-3.5 py-2.5 rounded-full border backdrop-blur-md shadow-xl transition-all duration-200 animate-[fadeSlide_0.2s_ease-out]"
              style={{
                backgroundColor: `${activeTokens.bgHex}e6`,
                borderColor: `rgba(${activeTokens.primaryRgb}, 0.4)`,
                boxShadow: `0 10px 30px rgba(0,0,0,0.6), 0 0 20px rgba(${activeTokens.primaryRgb}, 0.2)`,
              }}
            >
              {MODERN_PALETTE_LIST.map((palette) => {
                const isSelected = palette.id === modernPalette;
                return (
                  <button
                    key={palette.id}
                    type="button"
                    onClick={() => {
                      setModernPalette(palette.id);
                      setIsPaletteOpen(false);
                    }}
                    aria-label={`Switch palette to ${palette.label}`}
                    aria-pressed={isSelected}
                    title={palette.label}
                    className={`w-4 h-4 rounded-full cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? 'scale-115 ring-2 ring-white ring-offset-2 ring-offset-black'
                        : 'opacity-75 hover:opacity-100 hover:scale-110'
                    }`}
                    style={{
                      backgroundColor: palette.swatch,
                      boxShadow: isSelected ? `0 0 12px ${palette.swatch}` : undefined,
                    }}
                  />
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={() => setIsPaletteOpen((prev) => !prev)}
            aria-expanded={isPaletteOpen}
            aria-label="Choose Modern Era color palette"
            style={{
              backgroundColor: `${activeTokens.bgHex}d9`,
              borderColor: `rgba(${activeTokens.primaryRgb}, 0.45)`,
              boxShadow: isPaletteOpen
                ? `0 0 20px rgba(${activeTokens.primaryRgb}, 0.35)`
                : undefined,
            }}
            className="p-3.5 rounded-full border shadow-lg backdrop-blur-sm cursor-pointer transition-all duration-300 hover:brightness-125 flex items-center justify-center"
          >
            <Palette
              className="w-4 h-4 transition-transform duration-300"
              style={{ color: activeTokens.swatch }}
            />
          </button>
        </div>
      )}

      {/* Era Switch Button */}
      <button
        type="button"
        onClick={() => {
          setIsPaletteOpen(false);
          toggleEra();
        }}
        disabled={isTransitioning}
        style={
          isModern
            ? {
                backgroundColor: `${activeTokens.bgHex}d9`,
                borderColor: `rgba(${activeTokens.primaryRgb}, 0.4)`,
              }
            : undefined
        }
        className={`flex items-center gap-3 px-6 py-4 rounded-full border shadow-lg backdrop-blur-sm transition-colors duration-300 overflow-hidden group cursor-pointer disabled:cursor-not-allowed ${
          isModern
            ? 'text-slate-100 hover:brightness-125'
            : 'bg-zinc-900/90 border-white/10 text-zinc-300 hover:bg-white hover:text-black'
        }`}
      >
        <Tv
          className="w-4 h-4 transition-transform duration-500"
          style={isModern ? { color: activeTokens.swatch } : undefined}
        />
        <span className="text-[10px] uppercase tracking-[0.25em] font-bold whitespace-nowrap">
          {isModern ? 'Return to 1950s' : 'Switch to Modern Era'}
        </span>
      </button>
    </div>
  );
}
