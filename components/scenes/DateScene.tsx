'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { wedding } from '@/data/wedding';
import { CinematicScene, useTypingAnimation, playPianoKey } from './SceneWrapper';
import { useEffect } from 'react';

export function DateScene() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const typed = useTypingAnimation(wedding.date.display, inView, 100);

  useEffect(() => {
    if (typed.length > 0 && typed.length % 3 === 0) playPianoKey();
  }, [typed]);

  return (
    <CinematicScene id="date">
      <div ref={ref}>
        <p className="mb-4 text-xs tracking-[0.3em] uppercase text-[#d4af37]/70">Save the Date</p>
        <h2 className="font-serif text-5xl font-light tracking-wider text-gold-gradient sm:text-6xl md:text-7xl">
          {typed}
          {typed.length < wedding.date.display.length && (
            <span className="animate-pulse text-[#d4af37]">|</span>
          )}
        </h2>
      </div>
    </CinematicScene>
  );
}
