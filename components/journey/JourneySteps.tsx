'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTypingAnimation, playPianoKey, playSoftTick } from '@/components/scenes/SceneWrapper';
import { CountdownTimer } from '@/components/CountdownTimer';
import { wedding } from '@/data/wedding';
import { StepFrame } from './StepFrame';

interface Props {
  active: boolean;
}

export function SealStep({ active }: Props) {
  return (
    <StepFrame active={active}>
      <div className="flex flex-col items-center">
        <motion.div
          className="relative mb-6"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={active ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="relative flex h-28 w-28 items-center justify-center rounded-full sm:h-36 sm:w-36"
            style={{
              background: 'radial-gradient(circle at 35% 35%, #8b0000, #4a0000)',
              boxShadow: 'inset 0 4px 12px rgba(0,0,0,0.5), 0 0 30px rgba(212,175,55,0.3)',
            }}
            animate={
              active
                ? { scale: [1, 1.04, 0.96, 1.08], opacity: [1, 1, 0.5, 0] }
                : {}
            }
            transition={{ duration: 1.4, delay: 0.2, times: [0, 0.35, 0.65, 1] }}
          >
            <span className="font-serif text-2xl text-[#d4af37]/80">{wedding.couple.monogram}</span>
          </motion.div>
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.35) 0%, transparent 70%)' }}
            initial={{ scale: 0, opacity: 0 }}
            animate={active ? { scale: 2.5, opacity: [0, 0.7, 0] } : {}}
            transition={{ duration: 1.2, delay: 0.9 }}
          />
        </motion.div>
        <motion.p
          className="font-serif text-3xl font-light italic text-[#f5f1e8]/95 sm:text-4xl md:text-5xl lg:text-6xl"
          initial={{ opacity: 0, y: 12 }}
          animate={active ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          You are cordially invited…
        </motion.p>
      </div>
    </StepFrame>
  );
}

export function DateStep({ active }: Props) {
  const typed = useTypingAnimation(wedding.date.display, active, 70);

  useEffect(() => {
    if (active && typed.length > 0 && typed.length % 3 === 0) playPianoKey();
  }, [typed, active]);

  return (
    <StepFrame active={active}>
      <p className="mb-4 text-xs tracking-[0.3em] uppercase text-[#d4af37]/70 sm:text-sm">Save the Date</p>
      <h2 className="font-serif text-5xl font-light tracking-wider text-gold-gradient sm:text-6xl md:text-7xl lg:text-8xl">
        {typed}
        {typed.length < wedding.date.display.length && (
          <span className="animate-pulse text-[#d4af37]">|</span>
        )}
      </h2>
      <CountdownTimer active={active && typed.length === wedding.date.display.length} />
    </StepFrame>
  );
}

export function TimeStep({ active }: Props) {
  const { hour, minute } = wedding.time;
  const hourAngle = (hour % 12) * 30 + minute * 0.5;
  const minuteAngle = minute * 6;

  useEffect(() => {
    if (active) {
      const t = setTimeout(playSoftTick, 900);
      return () => clearTimeout(t);
    }
  }, [active]);

  return (
    <StepFrame active={active}>
      <div className="flex flex-col items-center gap-5">
        <motion.div
          className="relative h-32 w-32 sm:h-40 sm:w-40"
          initial={{ rotate: -6, opacity: 0 }}
          animate={active ? { rotate: 0, opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
        >
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <circle cx="100" cy="100" r="90" fill="none" stroke="#d4af37" strokeWidth="2" opacity="0.4" />
            <circle cx="100" cy="100" r="85" fill="#141b2d" stroke="#d4af37" strokeWidth="1" opacity="0.8" />
            {[...Array(12)].map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1={100 + 70 * Math.sin(angle)}
                  y1={100 - 70 * Math.cos(angle)}
                  x2={100 + 80 * Math.sin(angle)}
                  y2={100 - 80 * Math.cos(angle)}
                  stroke="#d4af37"
                  strokeWidth="1.5"
                  opacity="0.5"
                />
              );
            })}
            <line x1="100" y1="100" x2="100" y2="55" stroke="#d4af37" strokeWidth="3" strokeLinecap="round" transform={`rotate(${hourAngle}, 100, 100)`} />
            <line x1="100" y1="100" x2="100" y2="40" stroke="#f5f1e8" strokeWidth="2" strokeLinecap="round" transform={`rotate(${minuteAngle}, 100, 100)`} />
            <circle cx="100" cy="100" r="4" fill="#d4af37" />
          </svg>
        </motion.div>
        <motion.p
          className="font-serif text-3xl tracking-widest sm:text-4xl"
          initial={{ opacity: 0 }}
          animate={active ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          {wedding.time.display}
        </motion.p>
      </div>
    </StepFrame>
  );
}

export function VenueStep({ active }: Props) {
  const lines = [wedding.venue.room, wedding.venue.name, wedding.venue.postcode];

  return (
    <StepFrame active={active}>
      <p className="mb-6 font-serif text-2xl tracking-[0.25em] uppercase text-[#d4af37] sm:text-3xl md:text-4xl">
        Venue
      </p>
      <div className="space-y-5">
        {lines.map((line, i) => (
          <div key={line}>
            <motion.h2
              className="font-serif text-3xl font-light sm:text-4xl md:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
              animate={active ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 0.5, delay: i * 0.2 }}
            >
              {line}
            </motion.h2>
            <motion.div
              className="mx-auto mt-2 h-px max-w-xs bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"
              initial={{ scaleX: 0 }}
              animate={active ? { scaleX: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.2 + 0.15 }}
            />
          </div>
        ))}
      </div>
      <motion.a
        href={wedding.venue.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-no-advance
        className="mt-8 inline-flex items-center gap-2 border border-[#d4af37]/50 px-6 py-3 text-xs tracking-[0.2em] uppercase text-[#d4af37] transition-all hover:bg-[#d4af37]/10 hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]"
        initial={{ opacity: 0, y: 10 }}
        animate={active ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.7 }}
        onClick={(e) => e.stopPropagation()}
      >
        📍 Get Directions
      </motion.a>
    </StepFrame>
  );
}

export function ContactStep({ active }: Props) {
  return (
    <StepFrame active={active}>
      <p className="mb-6 text-[10px] tracking-[0.3em] uppercase text-[#d4af37]/70">Contact</p>
      <div className="space-y-4">
        {wedding.contact.map((phone, i) => (
          <motion.a
            key={phone}
            href={`tel:${phone}`}
            data-no-advance
            className="block font-serif text-2xl tracking-wider sm:text-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={active ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: i * 0.15 }}
            onClick={(e) => e.stopPropagation()}
          >
            {phone}
          </motion.a>
        ))}
      </div>
    </StepFrame>
  );
}

export function EndingStep({ active }: Props) {
  return (
    <StepFrame active={active}>
      <motion.p
        className="font-serif text-3xl font-light italic text-[#f5f1e8]/90 sm:text-4xl md:text-5xl lg:text-6xl"
        initial={{ opacity: 0 }}
        animate={active ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        {wedding.endingLine}
      </motion.p>
    </StepFrame>
  );
}

export function ThankYouStep({ active, onSkip }: Props & { onSkip: () => void }) {
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(wedding.whatsapp.message)}`;

  return (
    <StepFrame active={active}>
      <div data-no-advance onClick={(e) => e.stopPropagation()}>
        <p className="font-serif text-4xl text-gold-gradient sm:text-5xl">{wedding.couple.display}</p>
        <p className="mt-4 font-serif text-lg italic text-[#f5f1e8]/70 sm:text-xl">
          With love and gratitude,
          <br />
          we await your presence.
        </p>
        <p className="mt-6 text-[10px] tracking-[0.3em] uppercase text-[#d4af37]/50">
          {wedding.date.display} · {wedding.venue.name}
        </p>
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 border border-[#d4af37]/50 px-6 py-3 text-xs tracking-[0.2em] uppercase text-[#d4af37] hover:bg-[#d4af37]/10"
          initial={{ opacity: 0 }}
          animate={active ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          Share on WhatsApp
        </motion.a>
        <button
          type="button"
          onClick={onSkip}
          className="mt-4 block w-full py-2 text-[10px] tracking-[0.25em] uppercase text-[#f5f1e8]/35 transition-colors hover:text-[#d4af37]"
        >
          Skip this step →
        </button>
      </div>
    </StepFrame>
  );
}

export function FinalEndingStep({ active }: Props) {
  return (
    <StepFrame active={active}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={active ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.2 }}
      >
        <p className="text-5xl sm:text-6xl" aria-hidden="true">💍</p>
        <p className="mt-6 font-serif text-2xl tracking-[0.2em] uppercase text-[#d4af37] sm:text-3xl">
          Until We Meet
        </p>
        <p className="mt-8 font-serif text-4xl text-gold-gradient sm:text-5xl md:text-6xl">
          {wedding.couple.display}
        </p>
        <p className="mt-6 font-serif text-lg italic text-[#f5f1e8]/70 sm:text-xl">
          Thank you for being part of our story.
          <br />
          See you on the 7th of July.
        </p>
        <p className="mt-8 text-[10px] tracking-[0.35em] uppercase text-[#f5f1e8]/40">
          {wedding.date.display} · {wedding.time.display}
        </p>
        <p className="mt-3 text-[10px] tracking-[0.35em] uppercase text-[#d4af37]/40">
          {wedding.venue.name}
        </p>
      </motion.div>
    </StepFrame>
  );
}
