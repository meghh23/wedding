'use client';

import { wedding } from '@/data/wedding';

export function SaveTheDateFAB() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (typeof window !== 'undefined' ? window.location.href : '');
  const message = `${wedding.whatsapp.message}\n\n${siteUrl}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#0b0f1a]/95 px-5 py-3 text-sm font-medium tracking-wide text-[#d4af37] shadow-lg backdrop-blur-md transition-all hover:border-[#d4af37] hover:shadow-[0_0_30px_rgba(212,175,55,0.35)]"
      aria-label="Save the Date — Share on WhatsApp"
    >
      <span aria-hidden="true">👉</span>
      Save the Date
    </a>
  );
}
