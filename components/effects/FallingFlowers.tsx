'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';

const PETALS = ['🌸', '✿', '❀', '🏵', '✾'];

interface Flower {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  char: string;
  drift: number;
}

export function FallingFlowers({ active }: { active: boolean }) {
  const flowers = useMemo<Flower[]>(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 8,
        duration: Math.random() * 12 + 14,
        size: Math.random() * 0.6 + 0.6,
        char: PETALS[Math.floor(Math.random() * PETALS.length)],
        drift: Math.random() * 60 - 30,
      })),
    [],
  );

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[2] overflow-hidden">
      {flowers.map((f) => (
        <motion.span
          key={f.id}
          className="absolute select-none"
          style={{
            left: `${f.x}%`,
            fontSize: `${f.size}rem`,
            opacity: 0.55,
            filter: 'blur(0.3px)',
          }}
          initial={{ y: '-10vh', x: 0, rotate: 0 }}
          animate={{
            y: '110vh',
            x: f.drift,
            rotate: 360,
          }}
          transition={{
            duration: f.duration,
            delay: f.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {f.char}
        </motion.span>
      ))}
    </div>
  );
}
