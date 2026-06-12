'use client';

import { motion } from 'framer-motion';
import { wedding } from '@/data/wedding';

export function ThankYouEnding() {
  return (
    <section className="relative flex min-h-[60vh] flex-col items-center justify-center px-6 py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      >
        <p className="font-serif text-4xl text-gold-gradient sm:text-5xl md:text-6xl">
          {wedding.couple.display}
        </p>
        <p className="mt-6 font-serif text-xl italic text-[#f5f1e8]/70 sm:text-2xl">
          With love and gratitude,
          <br />
          we await your presence.
        </p>
        <p className="mt-8 text-xs tracking-[0.3em] uppercase text-[#d4af37]/50">
          {wedding.date.display} · {wedding.venue.name}
        </p>
      </motion.div>
    </section>
  );
}
