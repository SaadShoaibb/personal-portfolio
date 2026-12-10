'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { useEra } from '@/lib/era-context';
import { WhatsAppIcon, WHATSAPP_URL } from '@/components/whatsapp-button';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
}

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

const getReducedMotionSnapshot = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const getReducedMotionServerSnapshot = () => false;

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
}

export function HeroSection() {
  const { era } = useEra();
  const isModern = era === 'modern';
  const reducedMotion = usePrefersReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inViewRef = useRef(true);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let nodes: NodePoint[] = [];

    const initNodes = (w: number, h: number) => {
      const isCompact = w < 768;
      const count = isCompact ? 18 : 34;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * (isCompact ? 0.28 : 0.36),
        vy: (Math.random() - 0.5) * (isCompact ? 0.28 : 0.36),
        radius: (i % 3 === 0 ? 2.1 : 1.3),
        alpha: 0.25 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const isLite = document.body.classList.contains('perf-lite');
      dpr = isLite ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes(width, height);
    };

    resize();

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      const maxDist = width < 768 ? 115 : 155;
      const px = pointerRef.current.x * width;
      const py = pointerRef.current.y * height;

      // 1. Subtle architectural / oscilloscope waves
      const waveCount = isModern ? 3 : 2;
      for (let w = 0; w < waveCount; w++) {
        ctx.beginPath();
        const baseY = height * (0.52 + w * 0.055);
        const amp = (width < 768 ? 14 : 24) - w * 4;
        const freq = 0.0055 + w * 0.0022;
        const speed = t * (0.65 + w * 0.22);

        for (let x = 0; x <= width; x += 16) {
          const pointerPull = pointerRef.current.active
            ? Math.sin((x - px) * 0.01) * Math.exp(-Math.abs(x - px) / 260) * 10
            : 0;
          const y =
            baseY +
            Math.sin(x * freq + speed + w) * amp +
            Math.cos(x * freq * 0.5 - speed * 0.7) * (amp * 0.4) +
            pointerPull;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        if (isModern) {
          ctx.strokeStyle =
            w === 0
              ? 'rgba(129, 140, 248, 0.22)'
              : w === 1
                ? 'rgba(56, 189, 248, 0.14)'
                : 'rgba(99, 102, 241, 0.1)';
        } else {
          ctx.strokeStyle =
            w === 0 ? 'rgba(255, 255, 255, 0.14)' : 'rgba(255, 255, 255, 0.06)';
        }
        ctx.lineWidth = w === 0 ? 1.2 : 0.8;
        ctx.stroke();
      }

      // 2. Update & draw constellation nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reducedMotion) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          // Gentle pointer influence
          if (pointerRef.current.active) {
            const dx = px - n.x;
            const dy = py - n.y;
            const d2 = dx * dx + dy * dy;
            if (d2 > 100 && d2 < 32000) {
              n.x += dx * 0.0022;
              n.y += dy * 0.0022;
            }
          }
        }

        const pulse = 0.75 + 0.25 * Math.sin(t * 1.6 + n.phase);
        const nodeAlpha = n.alpha * pulse;

        // Connections
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * (isModern ? 0.22 : 0.14);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = isModern
              ? `rgba(129, 140, 248, ${lineAlpha.toFixed(3)})`
              : `rgba(255, 255, 255, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Pointer tether
        if (pointerRef.current.active) {
          const pd = Math.hypot(px - n.x, py - n.y);
          if (pd < maxDist * 1.15) {
            const pAlpha = (1 - pd / (maxDist * 1.15)) * (isModern ? 0.35 : 0.22);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(px, py);
            ctx.strokeStyle = isModern
              ? `rgba(56, 189, 248, ${pAlpha.toFixed(3)})`
              : `rgba(255, 255, 255, ${pAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Node dot / reticle
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = isModern
          ? i % 4 === 0
            ? `rgba(56, 189, 248, ${nodeAlpha.toFixed(3)})`
            : `rgba(165, 180, 252, ${nodeAlpha.toFixed(3)})`
          : `rgba(255, 255, 255, ${nodeAlpha.toFixed(3)})`;
        ctx.fill();

        // Subtle vintage crosshair on key nodes in 1950s mode
        if (!isModern && n.radius > 1.8) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${(nodeAlpha * 0.45).toFixed(3)})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(n.x - 5, n.y);
          ctx.lineTo(n.x + 5, n.y);
          ctx.moveTo(n.x, n.y - 5);
          ctx.lineTo(n.x, n.y + 5);
          ctx.stroke();
        }
      }
    };

    if (reducedMotion) {
      drawFrame(0);
      return () => {
        window.removeEventListener('resize', onResize);
      };
    }

    const loop = (now: number) => {
      if (inViewRef.current && !document.hidden) {
        drawFrame(now);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.clearTimeout(resizeTimer);
    };
  }, [isModern, reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative w-full min-h-[88vh] md:min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28 pb-24 px-6 md:px-12 [contain:paint] ${
        isModern ? 'bg-[#020617]' : 'bg-black'
      }`}
    >
      {/* Era-aligned ambient backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-700"
        style={{
          background: isModern
            ? 'radial-gradient(ellipse 75% 55% at 50% 35%, rgba(79, 70, 229, 0.24) 0%, rgba(15, 23, 42, 0.35) 50%, #020617 100%)'
            : 'radial-gradient(ellipse 70% 55% at 50% 45%, rgba(39, 39, 42, 0.42) 0%, rgba(9, 9, 11, 0.8) 55%, #000000 100%)',
        }}
      />

      {/* Modern Era floating ambient aura (GPU transform only) */}
      {isModern && !reducedMotion && (
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full opacity-25 blur-3xl z-0 animate-[orbFloat_14s_ease-in-out_infinite]"
          style={{
            background:
              'radial-gradient(circle, rgba(99, 102, 241, 0.55) 0%, rgba(56, 189, 248, 0.18) 45%, transparent 70%)',
          }}
        />
      )}

      {/* 1950s Era subtle CRT scanlines + architectural grid */}
      {!isModern && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(255,255,255,0.6) 0px, rgba(255,255,255,0.6) 1px, transparent 1px, transparent 4px)',
          }}
        />
      )}

      {/* Interactive lightweight Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
      />

      {/* Bottom edge fade into page */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-32 z-10 ${
          isModern
            ? 'bg-gradient-to-t from-[#020617] to-transparent'
            : 'bg-gradient-to-t from-black to-transparent'
        }`}
      />

      {/* Hero Foreground Content */}
      <div className="relative z-20 max-w-5xl w-full mx-auto flex flex-col items-center text-center">
        {/* Era / Availability Badge */}
        <div
          className={`inline-flex items-center gap-3 px-4 py-2 rounded-full border mb-8 transition-colors duration-500 ${
            isModern
              ? 'bg-indigo-950/50 border-indigo-400/30 text-indigo-200 shadow-[0_0_25px_rgba(99,102,241,0.18)]'
              : 'bg-zinc-950/80 border-white/15 text-zinc-300'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full animate-[signalBlink_2s_ease-in-out_infinite] ${
              isModern ? 'bg-sky-400 shadow-[0_0_8px_#38bdf8]' : 'bg-white'
            }`}
          />
          <span className="text-[10px] uppercase tracking-[0.35em] font-semibold">
            Full Stack &amp; DevOps Engineer
          </span>
          {isModern && <Sparkles className="w-3 h-3 text-indigo-300" />}
        </div>

        {/* Display Headline */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] font-bold tracking-tighter uppercase leading-[0.9] mb-6 select-none">
          Saad{' '}
          <span
            className={`transition-colors duration-500 ${
              isModern ? 'text-indigo-300/80' : 'text-zinc-500'
            }`}
          >
            Shoaib.
          </span>
        </h1>

        {/* Subheadline */}
        <p
          className={`max-w-xl text-sm sm:text-base md:text-lg font-light leading-relaxed mb-10 transition-colors duration-500 ${
            isModern ? 'text-slate-300' : 'text-zinc-400'
          }`}
        >
          Architecting resilient web platforms, cloud-native infrastructure, and
          high-craft digital experiences built for scale.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className={`group relative px-8 py-4 overflow-hidden rounded-full border transition-all duration-300 flex items-center justify-center cursor-pointer ${
              isModern
                ? 'bg-indigo-600/90 border-indigo-400/50 text-white hover:border-indigo-300 shadow-[0_0_30px_rgba(99,102,241,0.3)]'
                : 'bg-white border-white text-black hover:bg-zinc-200'
            }`}
          >
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold flex items-center gap-2">
              View Selected Work
              <ArrowDownRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </span>
          </a>

          <a
            href="#contact"
            className={`px-8 py-4 rounded-full border text-[10px] uppercase tracking-[0.3em] font-semibold transition-all duration-300 ${
              isModern
                ? 'bg-slate-900/60 border-indigo-400/25 text-indigo-100 hover:border-indigo-400/60 hover:bg-indigo-950/60'
                : 'bg-zinc-950/70 border-zinc-800 text-zinc-300 hover:border-white/50 hover:text-white'
            }`}
          >
            Start a Project
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp (0315 1103929)"
            title="Chat on WhatsApp"
            className={`group p-4 rounded-full border transition-all duration-300 flex items-center justify-center ${
              isModern
                ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-300 hover:bg-emerald-500/20 hover:border-emerald-300/70 shadow-[0_0_24px_rgba(16,185,129,0.2)]'
                : 'bg-zinc-950/80 border-zinc-800 text-zinc-300 hover:bg-white hover:text-black hover:border-white'
            }`}
          >
            <WhatsAppIcon className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-50 z-20 pointer-events-none">
        <span
          className={`text-[9px] uppercase tracking-[0.4em] font-medium ${
            isModern ? 'text-indigo-300' : 'text-zinc-400'
          }`}
        >
          Scroll
        </span>
        <div
          className={`relative w-px h-10 overflow-hidden ${
            isModern ? 'bg-indigo-950' : 'bg-zinc-800/60'
          }`}
        >
          <div
            className={`absolute inset-x-0 h-1/2 bg-gradient-to-b from-transparent to-transparent animate-[scrollLine_2s_linear_infinite] ${
              isModern ? 'via-indigo-400' : 'via-white'
            }`}
          />
        </div>
      </div>
    </section>
  );
}
