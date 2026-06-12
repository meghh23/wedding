'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { wedding } from '@/data/wedding';
import { CinematicScene } from './SceneWrapper';

const lines = [wedding.venue.room, wedding.venue.name, wedding.venue.postcode];

export function VenueScene() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <CinematicScene id="venue">
      <div ref={ref} className="space-y-8">
        <p className="text-xs tracking-[0.3em] uppercase text-[#d4af37]/70">Venue</p>
        {lines.map((line, i) => (
          <div key={line}>
            <motion.h2
              className="font-serif text-3xl font-light sm:text-4xl md:text-5xl"
              initial={{ opacity: 0, y: 30, scale: 1.1, filter: 'blur(6px)' }}
              animate={inView ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' } : {}}
              transition={{ duration: 1.2, delay: i * 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {line}
            </motion.h2>
            <motion.div
              className="gold-underline mx-auto mt-3 h-[2px] max-w-xs bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1, delay: i * 0.5 + 0.4 }}
            />
          </div>
        ))}
      </div>
    </CinematicScene>
  );
}
