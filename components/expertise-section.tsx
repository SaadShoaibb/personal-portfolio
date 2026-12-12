'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Code2,
  Database,
  Server,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { useEra } from '@/lib/era-context';
import { MODERN_PALETTES } from '@/lib/modern-palettes';

interface ExpertiseItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  impact: string;
  delivered: string[];
  tags: string[];
  icon: 'ai' | 'code' | 'server' | 'database' | 'shield';
}

const expertiseList: ExpertiseItem[] = [
  {
    id: 'llm-ops',
    title: 'LLM Ops & AI Agents',
    subtitle: 'AI-Powered Business Solutions & Automation',
    description:
      'Designing and deploying production AI agents, model-agnostic LLM pipelines, and bespoke AI-powered business solutions that automate operations, unlock insights, and drive measurable revenue.',
    impact: 'Operations Automation & Revenue Growth',
    delivered: [
      'Custom AI agents & autonomous business workflows',
      'RAG pipelines & multi-model tool-calling systems',
      'LLM observability, evals & latency optimization',
    ],
    tags: ['AI Agents', 'LLM Ops', 'RAG', 'Multi-Model', 'Automation'],
    icon: 'ai',
  },
  {
    id: 'fullstack',
    title: 'Fullstack Engineering',
    subtitle: 'Web Platforms & Cross-Platform Mobile',
    description:
      'Building fast, conversion-focused web applications and native mobile experiences with Next.js, React, React Native, and TypeScript.',
    impact: 'End-to-End Product Delivery',
    delivered: [
      'Multi-vendor marketplaces & SaaS portals',
      'Production iOS & Android apps with live tracking',
      'High-speed storefronts & admin dashboards',
    ],
    tags: ['Next.js', 'React Native', 'TypeScript', 'Tailwind CSS'],
    icon: 'code',
  },
  {
    id: 'devops',
    title: 'DevOps & Infrastructure',
    subtitle: 'Cloud-Native & Automated Delivery',
    description:
      'Architecting resilient cloud environments, containerized workloads, and zero-downtime CI/CD pipelines across AWS and VPS infrastructure.',
    impact: '99.9% Uptime & Zero-Downtime Releases',
    delivered: [
      'AWS ECS / Fargate multi-environment setups',
      'Automated GitHub Actions build & deploy pipelines',
      'Dockerized services & reverse-proxy routing',
    ],
    tags: ['Docker', 'AWS ECS', 'GitHub Actions', 'Kubernetes', 'CI/CD'],
    icon: 'server',
  },
  {
    id: 'backend',
    title: 'Backend Systems',
    subtitle: 'High-Throughput APIs & Data Architecture',
    description:
      'Engineering scalable REST and real-time backend services backed by clean relational schemas, caching, and reliable payment integrations.',
    impact: 'Low-Latency & Scalable Data Layers',
    delivered: [
      '10+ production REST APIs on PostgreSQL & Prisma',
      'Real-time WebSocket chat & order-state sync',
      'Payment gateways & third-party logistics APIs',
    ],
    tags: ['Node.js', 'NestJS', 'PostgreSQL', 'Prisma', 'Redis'],
    icon: 'database',
  },
  {
    id: 'security',
    title: 'Security & Reliability',
    subtitle: 'Auth, Isolation & Observability',
    description:
      'Hardening production systems with secure authentication flows, environment isolation, and proactive monitoring across the full stack.',
    impact: 'Enterprise-Grade Trust & Stability',
    delivered: [
      'OAuth, SAML & role-based access control',
      'Isolated staging & production environments',
      'Proactive error tracking & performance telemetry',
    ],
    tags: ['OAuth / SAML', 'RBAC', 'Sentry', 'Prometheus'],
    icon: 'shield',
  },
];

function PillarIcon({
  type,
  className,
}: {
  type: ExpertiseItem['icon'];
  className?: string;
}) {
  switch (type) {
    case 'ai':
      return <Bot className={className} />;
    case 'code':
      return <Code2 className={className} />;
    case 'server':
      return <Server className={className} />;
    case 'database':
      return <Database className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
  }
}

export function ExpertiseSection() {
  const { era, modernPalette } = useEra();
  const isModern = era === 'modern';
  const palette = MODERN_PALETTES[modernPalette];
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;

    let rafId = 0;
    let isNear = false;

    const updateActive = () => {
      rafId = 0;
      const threshold = window.innerHeight * 0.42;
      let current = 0;

      for (let i = 0; i < cardRefs.current.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = i;
        }
      }

      setActiveIndex((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!isNear) return;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isNear = entry.isIntersecting;
        if (isNear) updateActive();
      },
      { rootMargin: '250px 0px 250px 0px' }
    );

    observer.observe(rootEl);
    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const active = expertiseList[activeIndex];
  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(expertiseList.length).padStart(2, '0');

  return (
    <div ref={rootRef} className="w-full">
      {/* Section Header */}
      <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-20 gap-10">
        <div className="max-w-lg">
          <h2 className="text-xs uppercase tracking-[0.5em] text-zinc-400 mb-6 font-medium">
            Expertise
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
            Architecting the <br />
            <span className="text-zinc-300 font-light">Modern Web &amp; AI.</span>
          </h3>
        </div>
        <p className="max-w-xs text-zinc-400 text-[10px] uppercase tracking-[0.2em] leading-loose md:text-right">
          Specializing in AI agents, LLM Ops, and end-to-end engineering that
          boosts revenue and operations.
        </p>
      </div>

      {/* Sticky Split Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Sticky Summary Panel — Desktop only (mobile shows deliverables inside each stacked card) */}
        <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-32">
          <div
            style={
              isModern
                ? {
                    background: `linear-gradient(to bottom, rgba(${palette.deepRgb}, 0.55), ${palette.bgHex})`,
                    borderColor: `rgba(${palette.primaryRgb}, 0.28)`,
                    boxShadow: `0 20px 60px rgba(0,0,0,0.65), 0 0 40px rgba(${palette.primaryRgb}, 0.14)`,
                  }
                : undefined
            }
            className={`relative rounded-3xl p-6 sm:p-7 border transition-all duration-500 overflow-hidden ${
              isModern
                ? ''
                : 'bg-gradient-to-b from-zinc-900/80 via-zinc-950/95 to-black border-zinc-800/80 shadow-[0_20px_50px_rgba(0,0,0,0.7)]'
            }`}
          >
            {/* Top Icon + Index */}
            <div className="flex items-center justify-between mb-6">
              <div
                style={
                  isModern
                    ? {
                        backgroundColor: `rgba(${palette.primaryRgb}, 0.15)`,
                        borderColor: `rgba(${palette.lightRgb}, 0.3)`,
                        color: `rgb(${palette.lightRgb})`,
                      }
                    : undefined
                }
                className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-colors duration-500 ${
                  isModern
                    ? ''
                    : 'bg-zinc-900 border-zinc-700/70 text-white'
                }`}
              >
                <PillarIcon type={active.icon} className="w-5 h-5" />
              </div>

              <span
                style={isModern ? { color: `rgba(${palette.lightRgb}, 0.85)` } : undefined}
                className={`text-[10px] font-mono tracking-[0.25em] uppercase ${
                  isModern ? '' : 'text-zinc-400'
                }`}
              >
                {formattedIndex} / {formattedTotal}
              </span>
            </div>

            {/* Active Pillar Snapshot */}
            <div key={active.id} className="animate-[fadeSlide_0.35s_ease-out]">
              <p
                style={isModern ? { color: `rgb(${palette.secondaryRgb})` } : undefined}
                className={`text-[9px] uppercase tracking-[0.3em] font-semibold mb-2 ${
                  isModern ? '' : 'text-zinc-500'
                }`}
              >
                Things Built &amp; Delivered
              </p>

              <h4 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                {active.title}
              </h4>

              <p
                style={isModern ? { color: `rgba(${palette.lightRgb}, 0.8)` } : undefined}
                className={`text-xs uppercase tracking-[0.2em] mb-6 ${
                  isModern ? '' : 'text-zinc-400'
                }`}
              >
                {active.impact}
              </p>

              {/* Concise Deliverables List */}
              <ul className="space-y-3 mb-7">
                {active.delivered.map((item) => (
                  <li
                    key={item}
                    className={`flex items-start gap-3 text-sm font-light leading-relaxed ${
                      isModern ? 'text-slate-300' : 'text-zinc-300'
                    }`}
                  >
                    <CheckCircle2
                      style={isModern ? { color: palette.swatch } : undefined}
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        isModern ? '' : 'text-zinc-400'
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-5 border-t border-white/10">
                {active.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    style={
                      isModern
                        ? {
                            backgroundColor: `rgba(${palette.deepRgb}, 0.45)`,
                            borderColor: `rgba(${palette.primaryRgb}, 0.28)`,
                            color: `rgb(${palette.lightRgb})`,
                          }
                        : undefined
                    }
                    className={`px-3 py-1 rounded-full text-[9px] uppercase tracking-[0.2em] font-semibold border ${
                      isModern
                        ? ''
                        : 'bg-zinc-900/70 text-zinc-300 border-zinc-800'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Step Indicator Dots */}
            <div className="mt-7 flex items-center gap-2">
              {expertiseList.map((item, idx) => (
                <span
                  key={item.id}
                  style={
                    isModern
                      ? {
                          backgroundColor:
                            idx === activeIndex
                              ? palette.swatch
                              : `rgba(${palette.deepRgb}, 0.7)`,
                        }
                      : undefined
                  }
                  className={`h-1 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? isModern
                        ? 'w-7'
                        : 'w-7 bg-white'
                      : isModern
                        ? 'w-2'
                        : 'w-2 bg-zinc-800'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column — Smooth Scroll-Stacking Cards */}
        <div className="lg:col-span-7 flex flex-col">
          {/* Pill label matching the reference */}
          <div className="mb-6">
            <span
              style={
                isModern
                  ? {
                      backgroundColor: `rgba(${palette.deepRgb}, 0.45)`,
                      borderColor: `rgba(${palette.primaryRgb}, 0.32)`,
                      color: `rgb(${palette.lightRgb})`,
                    }
                  : undefined
              }
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[9px] uppercase tracking-[0.3em] font-semibold ${
                isModern
                  ? ''
                  : 'bg-zinc-950 border-zinc-800 text-zinc-300'
              }`}
            >
              <Sparkles
                style={isModern ? { color: `rgb(${palette.secondaryRgb})` } : undefined}
                className={`w-3 h-3 ${
                  isModern ? '' : 'text-white'
                }`}
              />
              Core Capabilities
            </span>
          </div>

          <div className="relative flex flex-col pb-16 lg:pb-44">
            {expertiseList.map((skill, index) => {
              const isCurrent = index === activeIndex;
              const isPassed = index < activeIndex;
              const depthBehind = Math.max(0, activeIndex - index);
              const mobileTop = 86 + index * 8;
              const desktopTop = 128 + index * 10;

              return (
                <div
                  key={skill.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  style={
                    {
                      '--card-top-sm': `${mobileTop}px`,
                      '--card-top-lg': `${desktopTop}px`,
                      zIndex: index + 1,
                      transform: isPassed
                        ? `scale(${Math.max(0.92, 1 - depthBehind * 0.022)})`
                        : 'scale(1)',
                      ...(isModern
                        ? {
                            backgroundColor: palette.bgHex,
                            borderColor: isCurrent
                              ? `rgba(${palette.lightRgb}, 0.45)`
                              : `rgba(${palette.primaryRgb}, 0.2)`,
                            boxShadow: isCurrent
                              ? `0 -10px 40px rgba(0,0,0,0.8), 0 0 30px rgba(${palette.primaryRgb}, 0.18)`
                              : `0 -10px 30px rgba(0,0,0,0.75)`,
                          }
                        : {}),
                    } as React.CSSProperties
                  }
                  className={`sticky top-[var(--card-top-sm)] lg:top-[var(--card-top-lg)] mb-8 lg:mb-16 last:mb-0 rounded-3xl p-6 sm:p-7 lg:p-9 border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] origin-top ${
                    isModern
                      ? ''
                      : `bg-[#09090b] ${
                          isCurrent
                            ? 'border-white/30 shadow-[0_-10px_40px_rgba(0,0,0,0.9)]'
                            : 'border-zinc-800/80 shadow-[0_-10px_30px_rgba(0,0,0,0.85)]'
                        }`
                  }`}
                >
                  <div className={`transition-opacity duration-500 ${isPassed ? 'opacity-35' : 'opacity-100'}`}>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div
                      style={
                        isModern
                          ? {
                              backgroundColor: `rgba(${palette.primaryRgb}, 0.12)`,
                              borderColor: `rgba(${palette.primaryRgb}, 0.28)`,
                              color: `rgb(${palette.lightRgb})`,
                            }
                          : undefined
                      }
                      className={`inline-flex p-3 rounded-xl border transition-colors duration-500 ${
                        isModern
                          ? ''
                          : 'bg-zinc-900 border-zinc-800 text-white'
                      }`}
                    >
                      <PillarIcon type={skill.icon} className="w-5 h-5" />
                    </div>

                    <span
                      style={isModern ? { color: `rgba(${palette.lightRgb}, 0.65)` } : undefined}
                      className={`text-[10px] font-mono tracking-[0.25em] ${
                        isModern ? '' : 'text-zinc-500'
                      }`}
                    >
                      0{index + 1}
                    </span>
                  </div>

                  <p
                    style={isModern ? { color: `rgb(${palette.secondaryRgb})` } : undefined}
                    className={`text-[10px] uppercase tracking-[0.25em] font-semibold mb-2 ${
                      isModern ? '' : 'text-zinc-500'
                    }`}
                  >
                    {skill.subtitle}
                  </p>

                  <h4 className="text-xl sm:text-2xl font-bold mb-3 tracking-tight">
                    {skill.title}
                  </h4>

                  <p
                    className={`text-sm mb-5 lg:mb-6 leading-relaxed font-light ${
                      isModern ? 'text-slate-300' : 'text-zinc-400'
                    }`}
                  >
                    {skill.description}
                  </p>

                  {/* Compact deliverables shown inside card on mobile/tablet */}
                  <ul className="lg:hidden space-y-2 mb-5 pt-4 border-t border-white/10">
                    {skill.delivered.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-2.5 text-xs font-light leading-relaxed ${
                          isModern ? 'text-slate-300' : 'text-zinc-300'
                        }`}
                      >
                        <CheckCircle2
                          style={isModern ? { color: palette.swatch } : undefined}
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            isModern ? '' : 'text-zinc-400'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {skill.tags.map((tag) => (
                      <span
                        key={tag}
                        style={
                          isModern
                            ? {
                                backgroundColor: `rgba(${palette.deepRgb}, 0.4)`,
                                borderColor: `rgba(${palette.primaryRgb}, 0.25)`,
                                color: `rgb(${palette.lightRgb})`,
                              }
                            : undefined
                        }
                        className={`px-3 py-1 rounded-full text-[9px] uppercase tracking-[0.2em] font-semibold border ${
                          isModern
                            ? ''
                            : 'bg-zinc-900/60 text-zinc-400 border-zinc-800'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
