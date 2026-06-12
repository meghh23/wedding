'use client';

import { motion } from 'framer-motion';
import { InvitationDownloadCard } from '@/components/InvitationDownloadCard';
import { downloadWeddingPdf } from '@/lib/downloadWeddingPdf';

interface Props {
  active: boolean;
  onComplete: () => void;
}

export function InvitationDownloadStep({ active, onComplete }: Props) {
  if (!active) return null;

  return (
    <motion.div
      className="flex h-[100dvh] w-full flex-col"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
    >
      {/* Scrollable preview */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 pt-8">
        <div data-no-advance className="mx-auto w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
          <div className="mb-4 text-center">
            <p className="mb-1 text-xs tracking-[0.3em] uppercase text-[#d4af37]/70">Your Invitation</p>
            <h2 className="font-serif text-2xl sm:text-3xl">Save Your Copy</h2>
          </div>
          <InvitationDownloadCard />
        </div>
      </div>

      {/* Fixed download bar — always visible */}
      <div
        data-no-advance
        className="shrink-0 border-t border-[#d4af37]/20 px-4 py-5"
        style={{ background: 'linear-gradient(to top, #0b0f1a 80%, transparent)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={downloadWeddingPdf}
          className="w-full border border-[#d4af37]/60 bg-[#d4af37]/10 py-4 text-xs font-medium tracking-[0.25em] uppercase text-[#d4af37] transition-all hover:border-[#d4af37] hover:bg-[#d4af37]/20 hover:shadow-[0_0_24px_rgba(212,175,55,0.2)]"
        >
          Download as PDF
        </button>
        <button
          type="button"
          onClick={onComplete}
          className="mt-3 w-full py-2 text-[10px] tracking-[0.25em] uppercase text-[#f5f1e8]/40 hover:text-[#d4af37]"
        >
          Continue to thank you →
        </button>
      </div>
    </motion.div>
  );
}
