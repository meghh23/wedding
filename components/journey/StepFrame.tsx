'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface StepFrameProps {
  children: ReactNode;
  active: boolean;
}

export function StepFrame({ children, active }: StepFrameProps) {
  return (
    <motion.div
      className="flex h-full w-full flex-col items-center justify-center px-6 py-8"
      initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
      animate={active ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: -16, filter: 'blur(6px)' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative z-10 w-full max-w-3xl text-center">{children}</div>
    </motion.div>
  );
}

export function TapHint({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <motion.p
      className="pointer-events-none absolute bottom-8 left-0 right-0 text-center text-[10px] tracking-[0.35em] uppercase text-[#f5f1e8]/35"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 2.5, repeat: Infinity }}
    >
      Tap anywhere to continue
    </motion.p>
  );
}
