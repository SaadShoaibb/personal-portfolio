'use client';

import { useEffect, useRef, useState } from 'react';
import { useEra } from '@/lib/era-context';
import { MODERN_PALETTES } from '@/lib/modern-palettes';

const experiences = [
  {
    role: "Full Stack & DevOps Engineer",
    company: "Insiyon • USA, Remote",
    period: "Mar 2026 — Present",
    description:
      "Developed and shipped cross-platform mobile apps with React Native, Expo, TypeScript, and JavaScript — production features, API integrations, auth, and device-specific functionality. Built supporting backend services and 10+ scalable REST APIs on high-throughput PostgreSQL, and owned builds, CI/CD, and cloud deployments across the product lifecycle.",
    tags: ["React Native", "Expo", "TypeScript", "PostgreSQL", "CI/CD", "DevOps"],
  },
  {
    role: "Full Stack & DevOps Engineer",
    company: "Evolisyss • USA/Canada, Remote",
    period: "Jan 2025 — Mar 2026",
    description:
      "Developed and maintained production web apps across e-commerce, booking, marketplace, and service domains with Next.js, React, Node.js, REST APIs, PostgreSQL, and cloud deployments. Architected secure auth pipelines and automated cloud workflows across 5 distinct client products with isolated production environments.",
    tags: ["Next.js", "React", "Node.js", "PostgreSQL", "DevOps", "Cloud"],
  },
  {
    role: "MERN Stack Developer",
    company: "EYAI Ventures • Karachi, Pakistan",
    period: "Jul 2024 — Oct 2024",
    description:
      "Engineered responsive e-commerce interfaces for ADMARC, integrating an AI-driven chatbot to automate customer support and lift engagement. Optimized production environments by resolving critical UI/UX bottlenecks and improving load times and usability.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "E-commerce"],
  },
  {
    role: "Frontend Developer",
    company: "AdMarc • Part-time, Remote",
    period: "Jan 2024 — Jun 2024",
    description:
      "Remotely based with a United States client. Designed and built front-end experiences for e-commerce websites with a focus on polished UI and conversion-minded flows.",
    tags: ["JavaScript", "Frontend", "E-commerce", "UI/UX"],
  },
];

export function ExperienceSection() {
  const { era, modernPalette } = useEra();
  const isModern = era === 'modern';
  const palette = MODERN_PALETTES[modernPalette];
  const timelineRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [filledDots, setFilledDots] = useState<boolean[]>(() =>
    experiences.map(() => false)
  );

  useEffect(() => {
    const container = timelineRef.current;
    if (!container) return;

    let rafId = 0;
    let isNear = false;

    const updateTimeline = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.65;
      const rawProgress = (triggerY - rect.top) / Math.max(rect.height, 1);
      const progress = Math.min(1, Math.max(0, rawProgress));

      if (beamRef.current) {
        beamRef.current.style.transform = `scaleY(${progress})`;
      }

      const nextFilled = experiences.map((_, idx) => {
        const dotEl = dotRefs.current[idx];
        if (!dotEl) return false;
        const dotRect = dotEl.getBoundingClientRect();
        return dotRect.top + dotRect.height / 2 <= triggerY;
      });

      setFilledDots((prev) => {
        if (
          prev.length === nextFilled.length &&
          prev.every((val, idx) => val === nextFilled[idx])
        ) {
          return prev;
        }
        return nextFilled;
      });
    };

    const onScroll = () => {
      if (!isNear) return;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateTimeline);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isNear = entry.isIntersecting;
        if (isNear) updateTimeline();
      },
      { rootMargin: '250px 0px 250px 0px' }
    );

    observer.observe(container);
    updateTimeline();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="w-full relative">
      <div
        className={`absolute right-[-10%] sm:right-[-5%] md:right-0 top-[11%] md:top-[20%] w-[180px] sm:w-[250px] md:w-[350px] lg:w-[450px] transition-all duration-700 pointer-events-none md:pointer-events-auto z-0 -translate-y-8 
          ${era === '1950s' 
            ? 'opacity-50 sm:opacity-50 md:opacity-50 grayscale hover:grayscale-0' 
            : 'opacity-80 md:opacity-100 grayscale-0'
          }`}
        style={{ WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)', maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)' }}
      >
        <img
          src="/saad.png"
          alt="Saad Shoaib"
          loading="lazy"
          decoding="async"
          width={450}
          height={600}
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-12">
        <div>
          <h2 className="text-xs uppercase tracking-[0.5em] text-zinc-400 mb-6 font-medium">Experience</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
            Where I&apos;ve <br /><span className="text-zinc-300 font-light">Built &amp; Shipped.</span>
          </h3>
        </div>
        <p className="max-w-[195px] sm:max-w-xs text-zinc-300 md:text-zinc-400 text-[10px] uppercase tracking-[0.2em] leading-loose md:text-right [text-shadow:0_2px_14px_rgba(0,0,0,0.95)] md:[text-shadow:none]">
          Years of shipping production systems <br />
          across <span className="text-white">startups</span> and <span className="text-white">enterprise</span>.
        </p>
      </div>

      <div ref={timelineRef} className="relative z-10">
        {/* Static track */}
        <div
          style={
            isModern ? { backgroundColor: `rgba(${palette.deepRgb}, 0.65)` } : undefined
          }
          className={`absolute left-0 md:left-8 top-0 bottom-0 w-px ${
            isModern ? '' : 'bg-zinc-800/80'
          }`}
        />

        {/* Scroll-driven active progress beam */}
        <div
          ref={beamRef}
          aria-hidden
          style={{
            transform: 'scaleY(0)',
            ...(isModern
              ? {
                  background: `linear-gradient(to bottom, ${palette.swatch}, rgb(${palette.secondaryRgb}), ${palette.swatch})`,
                  boxShadow: `0 0 12px rgba(${palette.primaryRgb}, 0.7)`,
                }
              : {}),
          }}
          className={`absolute left-0 md:left-8 top-0 bottom-0 w-px origin-top will-change-transform ${
            isModern
              ? ''
              : 'bg-gradient-to-b from-white via-zinc-200 to-white/70 shadow-[0_0_8px_rgba(255,255,255,0.4)]'
          }`}
        />

        <div className="flex flex-col gap-0">
          {experiences.map((exp, index) => {
            const isFilled = filledDots[index];
            return (
              <div
                key={index}
                className="group relative pl-10 md:pl-24 py-10 border-b border-zinc-800/40 last:border-b-0"
              >
                {/* Timeline Dot */}
                <div
                  ref={(el) => {
                    dotRefs.current[index] = el;
                  }}
                  className="absolute left-0 md:left-8 top-12 -translate-x-1/2 flex items-center justify-center"
                >
                  {/* Soft outer aura when filled */}
                  <span
                    aria-hidden
                    style={
                      isFilled && isModern
                        ? { backgroundColor: `rgba(${palette.primaryRgb}, 0.25)` }
                        : undefined
                    }
                    className={`absolute w-6 h-6 rounded-full transition-all duration-700 ease-out ${
                      isFilled
                        ? isModern
                          ? 'scale-100 opacity-100'
                          : 'scale-100 opacity-100 bg-white/15'
                        : 'scale-50 opacity-0'
                    }`}
                  />

                  {/* Outer ring */}
                  <div
                    style={
                      isModern
                        ? isFilled
                          ? {
                              borderColor: `rgb(${palette.lightRgb})`,
                              backgroundColor: palette.bgHex,
                              boxShadow: `0 0 14px rgba(${palette.primaryRgb}, 0.85)`,
                            }
                          : {
                              borderColor: `rgba(${palette.primaryRgb}, 0.35)`,
                              backgroundColor: palette.bgHex,
                            }
                        : undefined
                    }
                    className={`relative w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center transition-all duration-500 ease-out ${
                      isFilled
                        ? isModern
                          ? 'scale-110'
                          : 'border-white bg-black scale-110 shadow-[0_0_12px_rgba(255,255,255,0.65)]'
                        : isModern
                          ? ''
                          : 'border-zinc-700 bg-zinc-950 group-hover:border-zinc-400'
                    }`}
                  >
                    {/* Inner fill core */}
                    <span
                      style={
                        isModern ? { backgroundColor: `rgb(${palette.secondaryRgb})` } : undefined
                      }
                      className={`w-2 h-2 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isFilled ? 'scale-100' : 'scale-0 group-hover:scale-50'
                      } ${isModern ? '' : 'bg-white'}`}
                    />
                  </div>
                </div>

                <span
                  style={
                    isFilled && isModern
                      ? {
                          color: `rgb(${palette.lightRgb})`,
                          borderColor: `rgba(${palette.primaryRgb}, 0.45)`,
                          backgroundColor: `rgba(${palette.deepRgb}, 0.45)`,
                        }
                      : undefined
                  }
                  className={`inline-block text-[9px] uppercase tracking-[0.3em] font-bold mb-4 px-3 py-1.5 rounded-full border transition-colors duration-500 ${
                    isFilled
                      ? isModern
                        ? ''
                        : 'text-white border-white/30 bg-zinc-900/60'
                      : 'text-zinc-400 border-zinc-800/60 bg-zinc-900/30'
                  }`}
                >
                  {exp.period}
                </span>

                <h4 className="text-xl md:text-2xl font-bold tracking-tight mb-1 group-hover:text-white transition-colors">
                  {exp.role}
                </h4>
                <p className="text-sm text-zinc-400 font-medium mb-4">
                  {exp.company}
                </p>

                <p className="text-zinc-400 text-sm leading-relaxed max-w-xl mb-6 font-light">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-[9px] uppercase tracking-[0.2em] font-semibold bg-zinc-800/30 text-zinc-400 border border-zinc-700/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
