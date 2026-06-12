'use client';

import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { wedding } from '@/data/wedding';
import { CinematicScene, playSoftTick } from './SceneWrapper';

export function TimeScene() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const { hour, minute } = wedding.time;
  const hourAngle = (hour % 12) * 30 + minute * 0.5;
  const minuteAngle = minute * 6;

  useEffect(() => {
    if (inView) {
      const t = setTimeout(playSoftTick, 1800);
      return () => clearTimeout(t);
    }
  }, [inView]);

  return (
    <CinematicScene id="time">
      <div ref={ref} className="flex flex-col items-center gap-8">
        <motion.div
          className="relative h-40 w-40 sm:h-48 sm:w-48"
          initial={{ rotate: -8, opacity: 0 }}
          animate={inView ? { rotate: 0, opacity: 1 } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        >
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <circle cx="100" cy="100" r="90" fill="none" stroke="#d4af37" strokeWidth="2" opacity="0.4" />
            <circle cx="100" cy="100" r="85" fill="#141b2d" stroke="#d4af37" strokeWidth="1" opacity="0.8" />
            {[...Array(12)].map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const x1 = 100 + 70 * Math.sin(angle);
              const y1 = 100 - 70 * Math.cos(angle);
              const x2 = 100 + 80 * Math.sin(angle);
              const y2 = 100 - 80 * Math.cos(angle);
              return (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#d4af37" strokeWidth="1.5" opacity="0.5" />
              );
            })}
            <line
              x1="100" y1="100" x2="100" y2="55"
              stroke="#d4af37" strokeWidth="3" strokeLinecap="round"
              transform={`rotate(${hourAngle}, 100, 100)`}
            />
            <line
              x1="100" y1="100" x2="100" y2="40"
              stroke="#f5f1e8" strokeWidth="2" strokeLinecap="round"
              transform={`rotate(${minuteAngle}, 100, 100)`}
            />
            <circle cx="100" cy="100" r="4" fill="#d4af37" />
          </svg>
        </motion.div>

        <motion.p
          className="font-serif text-4xl tracking-widest text-[#f5f1e8] sm:text-5xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
        >
          {wedding.time.display}
        </motion.p>
      </div>
    </CinematicScene>
  );
}
