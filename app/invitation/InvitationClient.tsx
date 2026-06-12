'use client';

import { InvitationDownloadCard } from '@/components/InvitationDownloadCard';
import { downloadWeddingPdf } from '@/lib/downloadWeddingPdf';

export default function InvitationClient() {
  return (
    <div
      className="flex min-h-[100dvh] flex-col"
      style={{ background: 'radial-gradient(ellipse at center, #141b2d 0%, #0b0f1a 70%)' }}
    >
      <div className="flex-1 overflow-y-auto px-4 py-10">
        <div className="mx-auto w-full max-w-sm">
          <InvitationDownloadCard />
        </div>
      </div>

      <div className="shrink-0 border-t border-[#d4af37]/20 px-4 py-5">
        <button
          type="button"
          onClick={downloadWeddingPdf}
          className="w-full border border-[#d4af37]/60 py-4 text-xs tracking-[0.2em] uppercase text-[#d4af37]"
        >
          Download as PDF
        </button>
        <a
          href="/"
          className="mt-3 block w-full py-2 text-center text-[10px] tracking-[0.2em] uppercase text-[#f5f1e8]/40"
        >
          Back to invitation
        </a>
      </div>
    </div>
  );
}
