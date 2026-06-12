'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { wedding } from '@/data/wedding';
import { GoldenParticles } from '@/components/effects/GoldenParticles';
import { FallingFlowers } from '@/components/effects/FallingFlowers';

interface Props {
  onOpen: () => void;
  showTapHint?: boolean;
}

export function CinematicIntro({ onOpen, showTapHint = false }: Props) {
  const [glowVisible, setGlowVisible] = useState(false);
  const [flowersActive, setFlowersActive] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setGlowVisible(true), 400);
    const t2 = setTimeout(() => setFlowersActive(true), 900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center"
        style={{
          background: 'radial-gradient(ellipse at center, #141b2d 0%, #0b0f1a 70%)',
        }}
        exit={{ opacity: 0, filter: 'blur(12px)' }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        onClick={() => showTapHint && onOpen()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (showTapHint && (e.key === 'Enter' || e.key === ' ')) onOpen();
        }}
        aria-label="Tap anywhere to open invitation"
      >
        <GoldenParticles />
        <FallingFlowers active={flowersActive} />

        <motion.div
          className="pointer-events-none absolute h-56 w-56 rounded-full sm:h-80 sm:w-80"
          style={{
            background: 'radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%)',
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={glowVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.8, ease: 'easeOut' }}
        />

        <div className="pointer-events-none relative z-10 mx-auto max-w-2xl px-6 text-center">
          <motion.div
            className="text-6xl sm:text-7xl md:text-8xl"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.8 }}
            aria-hidden="true"
          >
            💍
          </motion.div>

          <motion.p
            className="mt-8 text-xs tracking-[0.35em] uppercase text-[#f5f1e8]/70 sm:text-sm"
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.35em' }}
            transition={{ duration: 1.2, delay: 1.2 }}
          >
            {wedding.introLine.split('\n').map((line, i) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </motion.p>

          <motion.h1
            className="mt-6 font-serif text-5xl font-light tracking-wide text-gold-gradient sm:text-6xl md:text-7xl lg:text-8xl"
            initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 1.8 }}
          >
            {wedding.couple.display}
          </motion.h1>
        </div>

        {showTapHint && (
          <motion.p
            className="pointer-events-none absolute bottom-10 left-0 right-0 text-center text-[10px] tracking-[0.35em] uppercase text-[#f5f1e8]/35"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.55, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            Tap anywhere to continue
          </motion.p>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
