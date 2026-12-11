'use client';

import { ArrowUpRight } from 'lucide-react';
import { useEra } from '@/lib/era-context';

export const WHATSAPP_URL = 'https://wa.me/923151103929';

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.141.266.109 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

export function WhatsAppContactButton() {
  const { era } = useEra();
  const isModern = era === 'modern';

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp at 03151103929"
      className={`group mt-8 inline-flex items-center justify-center gap-3 md:gap-3.5 px-5 md:px-7 py-3.5 rounded-full border max-w-full transition-all duration-300 ${
        isModern
          ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-200 hover:bg-emerald-500/20 hover:border-emerald-300/70 shadow-[0_0_24px_rgba(16,185,129,0.18)]'
          : 'bg-zinc-900/80 border-zinc-700 text-zinc-200 hover:bg-white hover:text-black hover:border-white'
      }`}
    >
      <WhatsAppIcon
        className={`w-4 h-4 shrink-0 transition-transform duration-300 group-hover:scale-110 ${
          isModern ? 'text-emerald-400' : 'text-current'
        }`}
      />
      <span className="text-[10px] md:text-[11px] uppercase tracking-[0.18em] md:tracking-[0.25em] font-semibold whitespace-nowrap">
        WhatsApp • 0315 1103929
      </span>
      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
    </a>
  );
}
