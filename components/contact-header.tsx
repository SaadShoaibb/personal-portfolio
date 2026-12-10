'use client';

import { useState } from 'react';
import { useEra } from '@/lib/era-context';

export function ContactHeader() {
  const { era } = useEra();
  const isModern = era === 'modern';
  const [isLit, setIsLit] = useState(false);

  return (
    <div className="relative flex flex-col items-center">
      {/* Ambient spotlight cast by the bulb / beacon */}
      <div
        aria-hidden
        className={`pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[340px] sm:w-[480px] h-[260px] rounded-full blur-3xl transition-all duration-700 ease-out ${
          isLit ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}
        style={{
          background: isModern
            ? 'radial-gradient(ellipse at 50% 25%, rgba(99, 102, 241, 0.28) 0%, rgba(56, 189, 248, 0.1) 45%, transparent 72%)'
            : 'radial-gradient(ellipse at 50% 25%, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.04) 48%, transparent 72%)',
        }}
      />

      {/* Interactive Era-Adaptive Light */}
      <button
        type="button"
        onClick={() => setIsLit((prev) => !prev)}
        aria-pressed={isLit}
        aria-label={isLit ? 'Dim light' : 'Turn light on'}
        className="group/bulb relative z-10 mb-6 flex flex-col items-center cursor-pointer focus:outline-none"
      >
        {/* Custom Era-Aligned Hover Pill + Periodic Hint when Off */}
        <span
          aria-hidden
          className={`pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full border text-[9px] uppercase tracking-[0.25em] font-semibold transition-all duration-300 ${
            !isLit
              ? 'animate-[hintPeek_6s_ease-in-out_infinite] group-hover/bulb:animate-none'
              : 'opacity-0 translate-y-1.5'
          } group-hover/bulb:opacity-100 group-hover/bulb:translate-y-0 ${
            isModern
              ? 'bg-indigo-950/90 border-indigo-400/35 text-indigo-200 shadow-[0_0_20px_rgba(99,102,241,0.3)]'
              : 'bg-zinc-950/95 border-white/20 text-zinc-200 shadow-[0_4px_16px_rgba(0,0,0,0.8)]'
          }`}
        >
          {isLit ? 'Click to dim' : 'Tap to illuminate'}
        </span>

        {isModern ? (
          /* ─── Modern Era: Floating Inductive Halo & Cyan/Indigo Core ─── */
          <div className="relative flex flex-col items-center">
            <div className="w-px h-8 bg-gradient-to-b from-transparent via-indigo-400/50 to-indigo-300 transition-all duration-500 group-hover/bulb:h-9" />
            <div
              className={`relative w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-500 group-hover/bulb:scale-110 ${
                isLit
                  ? 'border-indigo-400/60 bg-indigo-950/70 shadow-[0_0_28px_rgba(99,102,241,0.55),0_0_60px_rgba(56,189,248,0.22)] group-hover/bulb:border-sky-300/80 group-hover/bulb:shadow-[0_0_38px_rgba(99,102,241,0.85),0_0_75px_rgba(56,189,248,0.38)]'
                  : 'border-slate-700/60 bg-slate-950/80 shadow-none group-hover/bulb:border-indigo-400/40'
              }`}
            >
              {/* Periodic inductive sonar pulse when turned off */}
              {!isLit && (
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-full border border-indigo-400/60 animate-[hintRipple_6s_ease-out_infinite] group-hover/bulb:animate-none"
                />
              )}

              {/* Inner orbital ring */}
              <div
                className={`w-7 h-7 rounded-full border border-dashed transition-all duration-700 flex items-center justify-center group-hover/bulb:rotate-90 ${
                  isLit
                    ? 'border-sky-300/75 scale-100'
                    : 'border-slate-700 scale-90 group-hover/bulb:border-indigo-400/50'
                }`}
              >
                {/* Luminous core */}
                <span
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                    isLit
                      ? 'bg-sky-300 shadow-[0_0_12px_#7dd3fc] scale-100 group-hover/bulb:scale-125 group-hover/bulb:bg-white'
                      : 'bg-indigo-400/70 scale-75 animate-[filamentSpark_6s_ease-in-out_infinite] group-hover/bulb:bg-indigo-300 group-hover/bulb:animate-none'
                  }`}
                />
              </div>
            </div>
          </div>
        ) : (
          /* ─── 1950s Era: Hanging Vintage Edison Filament Bulb ─── */
          <div className="relative flex flex-col items-center">
            {/* Suspension cord */}
            <div className="w-px h-8 bg-gradient-to-b from-transparent via-zinc-600 to-zinc-400 transition-all duration-500 group-hover/bulb:h-9" />
            {/* Periodic monochrome spark ripple when turned off */}
            {!isLit && (
              <span
                aria-hidden
                className="pointer-events-none absolute top-9 w-12 h-12 rounded-full border border-white/40 animate-[hintRipple_6s_ease-out_infinite] group-hover/bulb:animate-none"
              />
            )}
            <svg
              viewBox="0 0 64 80"
              className={`w-12 h-14 transition-all duration-500 origin-top group-hover/bulb:scale-110 group-hover/bulb:-rotate-3 ${
                isLit
                  ? 'drop-shadow-[0_0_18px_rgba(255,255,255,0.45)] group-hover/bulb:drop-shadow-[0_0_28px_rgba(255,255,255,0.8)]'
                  : 'opacity-70 group-hover/bulb:opacity-95'
              }`}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Socket cap */}
              <rect
                x="24"
                y="4"
                width="16"
                height="10"
                rx="2"
                className="fill-zinc-800 stroke-zinc-500"
                strokeWidth="1.5"
              />
              <line x1="25" y1="8" x2="39" y2="8" className="stroke-zinc-600" strokeWidth="1" />
              <line x1="25" y1="11" x2="39" y2="11" className="stroke-zinc-600" strokeWidth="1" />

              {/* Glass bulb */}
              <path
                d="M23 14 C13 20, 12 36, 19 46 C22.5 51, 24 55, 24 60 L40 60 C40 55, 41.5 51, 45 46 C52 36, 51 20, 41 14 Z"
                className={`transition-all duration-500 ${
                  isLit
                    ? 'fill-white/[0.08] stroke-white/80'
                    : 'fill-zinc-950/60 stroke-zinc-600'
                }`}
                strokeWidth="1.5"
              />

              {/* Filament stems */}
              <path
                d="M28 60 L28 36 M36 60 L36 36"
                className={isLit ? 'stroke-zinc-400' : 'stroke-zinc-700'}
                strokeWidth="1.1"
              />

              {/* Glowing tungsten coil (periodic spark when off) */}
              <path
                d="M28 36 Q30 29 32 36 Q34 29 36 36"
                className={`transition-all duration-500 ${
                  isLit
                    ? 'stroke-white'
                    : 'stroke-zinc-400 animate-[filamentSpark_6s_ease-in-out_infinite] group-hover/bulb:stroke-white group-hover/bulb:animate-none'
                }`}
                strokeWidth={isLit ? '2' : '1.4'}
                strokeLinecap="round"
              />

              {/* Subtle light rays when lit (always rendered for smooth fade/scale) */}
              <g
                className={`stroke-white/45 transition-all duration-700 ease-out origin-center ${
                  isLit ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                }`}
                strokeWidth="1.2"
                strokeLinecap="round"
              >
                <line x1="8" y1="34" x2="4" y2="34" />
                <line x1="60" y1="34" x2="56" y2="34" />
                <line x1="12" y1="21" x2="8" y2="18" />
                <line x1="52" y1="21" x2="56" y2="18" />
                <line x1="12" y1="47" x2="8" y2="50" />
                <line x1="52" y1="47" x2="56" y2="50" />
              </g>
            </svg>
          </div>
        )}
      </button>

      {/* Headline */}
      <h2 className="relative z-10 text-5xl md:text-8xl font-bold tracking-tighter uppercase mb-12 leading-none">
        Start a <br />
        <span
          className="outline-text transition-[text-shadow,-webkit-text-stroke,opacity] duration-700 ease-out"
          style={
            isLit
              ? {
                  WebkitTextStroke: isModern
                    ? '1px rgba(165, 180, 252, 0.85)'
                    : '1px rgba(255, 255, 255, 0.72)',
                  textShadow: isModern
                    ? '0 0 36px rgba(99, 102, 241, 0.35)'
                    : '0 0 28px rgba(255, 255, 255, 0.14)',
                }
              : {
                  WebkitTextStroke: isModern
                    ? '1px rgba(129, 140, 248, 0.35)'
                    : '1px rgba(255, 255, 255, 0.14)',
                  textShadow: '0 0 0 rgba(0, 0, 0, 0)',
                }
          }
        >
          Conversation
        </span>
      </h2>
    </div>
  );
}
