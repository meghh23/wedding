'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { wedding } from '@/data/wedding';
import { CinematicScene } from './SceneWrapper';

export function ContactScene() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <CinematicScene id="contact">
      <div ref={ref}>
        <p className="mb-8 text-xs tracking-[0.3em] uppercase text-[#d4af37]/70">Contact</p>
        <div className="space-y-6">
          {wedding.contact.map((phone, i) => (
            <motion.a
              key={phone}
              href={`tel:${phone}`}
              className="block font-serif text-3xl tracking-wider text-[#f5f1e8] transition-colors hover:text-[#d4af37] sm:text-4xl"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: i * 0.35 }}
            >
              <motion.span
                animate={inView ? { textShadow: ['0 0 0px rgba(212,175,55,0)', '0 0 20px rgba(212,175,55,0.5)', '0 0 0px rgba(212,175,55,0)'] } : {}}
                transition={{ duration: 2, delay: i * 0.35 + 0.8 }}
              >
                {phone}
              </motion.span>
            </motion.a>
          ))}
        </div>
      </div>
    </CinematicScene>
  );
}

export function EndingScene() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <CinematicScene id="ending">
      <motion.p
        ref={ref}
        className="font-serif text-2xl italic text-[#f5f1e8]/80 sm:text-3xl md:text-4xl"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 2 }}
      >
        {wedding.endingLine}
      </motion.p>
    </CinematicScene>
  );
}
