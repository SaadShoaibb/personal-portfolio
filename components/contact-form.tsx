'use client';

import { useState } from 'react';
import { useEra } from '@/lib/era-context';
import { MODERN_PALETTES } from '@/lib/modern-palettes';

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const { era, modernPalette } = useEra();
  const isModern = era === 'modern';
  const palette = MODERN_PALETTES[modernPalette];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Form submitted:", data);
      setStatus("success");
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md mx-auto mt-20 flex flex-col gap-6 text-left"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-medium ml-1">Name</label>
        <input
          required
          type="text"
          id="name"
          name="name"
          style={
            isModern
              ? {
                  backgroundColor: `rgba(${palette.deepRgb}, 0.35)`,
                  borderColor: `rgba(${palette.primaryRgb}, 0.25)`,
                }
              : undefined
          }
          className="w-full bg-zinc-900/50 border border-zinc-800 focus:border-zinc-500 rounded-xl px-5 py-4 text-sm text-zinc-300 outline-none transition-colors"
          placeholder="John Doe"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-medium ml-1">Email</label>
        <input
          required
          type="email"
          id="email"
          name="email"
          style={
            isModern
              ? {
                  backgroundColor: `rgba(${palette.deepRgb}, 0.35)`,
                  borderColor: `rgba(${palette.primaryRgb}, 0.25)`,
                }
              : undefined
          }
          className="w-full bg-zinc-900/50 border border-zinc-800 focus:border-zinc-500 rounded-xl px-5 py-4 text-sm text-zinc-300 outline-none transition-colors"
          placeholder="john@example.com"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-medium ml-1">Message</label>
        <textarea
          required
          id="message"
          name="message"
          rows={4}
          style={
            isModern
              ? {
                  backgroundColor: `rgba(${palette.deepRgb}, 0.35)`,
                  borderColor: `rgba(${palette.primaryRgb}, 0.25)`,
                }
              : undefined
          }
          className="w-full bg-zinc-900/50 border border-zinc-800 focus:border-zinc-500 rounded-xl px-5 py-4 text-sm text-zinc-300 outline-none transition-colors resize-none"
          placeholder="Tell me about your project..."
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading" || status === "success"}
        style={
          isModern
            ? {
                backgroundColor: palette.swatch,
                color: '#ffffff',
                boxShadow: `0 0 28px rgba(${palette.primaryRgb}, 0.3)`,
              }
            : undefined
        }
        className="relative overflow-hidden w-full bg-white text-black font-semibold tracking-wide rounded-xl py-4 flex items-center justify-center transition-all cursor-pointer active:scale-95 hover:brightness-110 disabled:opacity-70 disabled:active:scale-100"
      >
        {status === "idle" && "Send Message"}
        {status === "loading" && (
          <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
        )}
        {status === "success" && "Message Sent!"}
        {status === "error" && "Error Sending"}
      </button>

      {status === "success" && (
        <p className="text-xs text-center text-green-500 mt-2 font-medium">I'll get back to you as soon as possible.</p>
      )}
    </form>
  );
}
