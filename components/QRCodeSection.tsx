'use client';

import { QRCodeSVG } from 'qrcode.react';
import { wedding } from '@/data/wedding';

export function QRCodeSection() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (typeof window !== 'undefined' ? window.location.origin : 'https://your-wedding-site.vercel.app');

  const downloadQr = () => {
    const svg = document.getElementById('wedding-qr');
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${wedding.couple.partner1}-${wedding.couple.partner2}-qr.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="digital-access" className="cinematic-scene">
      <div className="text-center">
        <p className="mb-2 text-xs tracking-[0.3em] uppercase text-[#d4af37]/70">Digital Access</p>
        <h2 className="font-serif text-3xl font-light sm:text-4xl">Scan to Open Invitation</h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-[#f5f1e8]/60">
          Print this QR code on your physical invitation cards for guests to access the website instantly.
        </p>

        <div className="mx-auto mt-10 inline-block rounded-lg border-2 border-[#d4af37]/40 bg-white p-6 gold-glow">
          <QRCodeSVG
            id="wedding-qr"
            value={siteUrl}
            size={220}
            level="H"
            fgColor="#0b0f1a"
            bgColor="#ffffff"
            imageSettings={{
              src: '',
              height: 0,
              width: 0,
              excavate: false,
            }}
          />
        </div>

        <p className="mt-4 text-xs text-[#f5f1e8]/40">{siteUrl}</p>

        <button
          type="button"
          onClick={downloadQr}
          className="mt-6 border border-[#d4af37]/40 px-6 py-3 text-xs tracking-[0.2em] uppercase text-[#d4af37] transition-all hover:border-[#d4af37] hover:bg-[#d4af37]/10"
        >
          Download Print-Ready QR
        </button>
      </div>
    </section>
  );
}
