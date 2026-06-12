'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CinematicScene } from './SceneWrapper';

export function SealScene() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <CinematicScene id="seal">
      <div ref={ref} className="flex flex-col items-center">
        <motion.div
          className="relative mb-10"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 1.5 }}
        >
          {/* Wax seal */}
          <motion.div
            className="relative flex h-32 w-32 items-center justify-center rounded-full sm:h-40 sm:w-40"
            style={{
              background: 'radial-gradient(circle at 35% 35%, #8b0000, #4a0000)',
              boxShadow: 'inset 0 4px 12px rgba(0,0,0,0.5), 0 0 40px rgba(212,175,55,0.3)',
            }}
            animate={
              inView
                ? {
                    scale: [1, 1.05, 0.95, 1.1],
                    opacity: [1, 1, 0.6, 0],
                  }
                : {}
            }
            transition={{ duration: 2.5, delay: 0.5, times: [0, 0.3, 0.6, 1] }}
          >
            <span className="font-serif text-3xl text-[#d4af37]/80">M&D</span>
          </motion.div>

          {/* Golden glow expansion */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(212,175,55,0.4) 0%, transparent 70%)',
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={inView ? { scale: 3, opacity: [0, 0.8, 0] } : {}}
            transition={{ duration: 2, delay: 1.8 }}
          />
        </motion.div>

        <motion.p
          className="font-serif text-2xl italic text-[#f5f1e8]/90 sm:text-3xl md:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 2.2 }}
        >
          You are cordially invited…
        </motion.p>
      </div>
    </CinematicScene>
  );
}
