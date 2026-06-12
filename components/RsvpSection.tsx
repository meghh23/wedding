'use client';

import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoldenParticles } from '@/components/effects/GoldenParticles';

export function RsvpSection() {
  const [name, setName] = useState('');
  const [guests, setGuests] = useState(1);
  const [status, setStatus] = useState<'Yes' | 'No' | ''>('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [burst, setBurst] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !status) {
      setError('Please fill in your name and attendance.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, guests, status }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? 'Failed to submit');
      }
      setBurst(true);
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="rsvp" className="relative min-h-screen py-20">
      <div className="mx-auto grid max-w-6xl gap-0 lg:grid-cols-2">
        {/* Left — Form */}
        <div className="relative z-10 px-6 py-12 lg:px-12">
          <p className="mb-2 text-xs tracking-[0.3em] uppercase text-[#d4af37]/70">RSVP</p>
          <h2 className="font-serif text-4xl font-light text-[#f5f1e8] sm:text-5xl">Kindly Respond</h2>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                className="relative mt-12 text-center lg:text-left"
                initial={{ opacity: 0, scale: 0.95, filter: 'blur(8px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 1.2 }}
              >
                {burst && <GoldenParticles />}
                <p className="font-serif text-2xl italic leading-relaxed text-[#d4af37] sm:text-3xl">
                  &ldquo;Thank you. Your response has been recorded with love.&rdquo;
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="mt-10 space-y-6"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, filter: 'blur(8px)' }}
                transition={{ duration: 0.8 }}
              >
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs tracking-[0.15em] uppercase text-[#f5f1e8]/60">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full border-b border-[#d4af37]/30 bg-transparent py-3 text-[#f5f1e8] outline-none transition-colors focus:border-[#d4af37]"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="guests" className="mb-2 block text-xs tracking-[0.15em] uppercase text-[#f5f1e8]/60">
                    Number of Guests
                  </label>
                  <select
                    id="guests"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full border-b border-[#d4af37]/30 bg-[#0b0f1a] py-3 text-[#f5f1e8] outline-none focus:border-[#d4af37]"
                  >
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>

                <fieldset>
                  <legend className="mb-3 text-xs tracking-[0.15em] uppercase text-[#f5f1e8]/60">
                    Attendance *
                  </legend>
                  <div className="space-y-3">
                    <label className="flex cursor-pointer items-center gap-3">
                      <input
                        type="radio"
                        name="status"
                        value="Yes"
                        checked={status === 'Yes'}
                        onChange={() => setStatus('Yes')}
                        className="accent-[#d4af37]"
                      />
                      <span>Yes, I will attend</span>
                    </label>
                    <label className="flex cursor-pointer items-center gap-3">
                      <input
                        type="radio"
                        name="status"
                        value="No"
                        checked={status === 'No'}
                        onChange={() => setStatus('No')}
                        className="accent-[#d4af37]"
                      />
                      <span>Sorry, I cannot attend</span>
                    </label>
                  </div>
                </fieldset>

                {error && <p className="text-sm text-red-400">{error}</p>}

                <motion.button
                  type="submit"
                  disabled={loading}
                  className="mt-4 inline-flex items-center gap-2 border border-[#d4af37]/50 bg-[#d4af37]/10 px-8 py-4 text-sm tracking-[0.2em] uppercase text-[#d4af37] transition-all hover:border-[#d4af37] hover:bg-[#d4af37]/20 hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] disabled:opacity-50"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span aria-hidden="true">👉</span>
                  {loading ? 'Sending…' : 'Send RSVP'}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Right — Animated background */}
        <div className="relative hidden min-h-[500px] overflow-hidden lg:block">
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at 30% 50%, rgba(212,175,55,0.12) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(212,175,55,0.08) 0%, transparent 50%), #141b2d',
            }}
          />
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(212,175,55,0.03) 40px, rgba(212,175,55,0.03) 41px)',
            }}
            animate={{ backgroundPosition: ['0px 0px', '80px 80px'] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="font-serif text-[12rem] text-[#d4af37]/5"
              animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            >
              💍
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
