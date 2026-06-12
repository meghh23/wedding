'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { StepFrame } from './StepFrame';

interface Props {
  active: boolean;
  onComplete: () => void;
}

async function parseErrorResponse(res: Response): Promise<string> {
  const type = res.headers.get('content-type') ?? '';
  if (type.includes('application/json')) {
    const data = await res.json();
    return data.error ?? 'Failed to submit RSVP';
  }
  return 'Server unavailable. Please refresh the page and try again.';
}

export function RsvpStep({ active, onComplete }: Props) {
  const [name, setName] = useState('');
  const [guests, setGuests] = useState(1);
  const [status, setStatus] = useState<'Yes' | 'No' | ''>('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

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
        throw new Error(await parseErrorResponse(res));
      }

      const type = res.headers.get('content-type') ?? '';
      if (!type.includes('application/json')) {
        throw new Error('Invalid server response. Please try again.');
      }

      await res.json();
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <StepFrame active={active}>
      <div data-no-advance className="mx-auto max-w-sm text-left" onClick={(e) => e.stopPropagation()}>
        <p className="mb-1 text-center text-[10px] tracking-[0.3em] uppercase text-[#d4af37]/70">RSVP</p>
        <h2 className="mb-6 text-center font-serif text-2xl sm:text-3xl">Kindly Respond</h2>

        {submitted ? (
          <div className="text-center">
            <motion.p
              className="font-serif text-lg italic text-[#d4af37] sm:text-xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              &ldquo;Thank you. Your response has been recorded with love.&rdquo;
            </motion.p>
            <button
              type="button"
              onClick={onComplete}
              className="mt-8 w-full border border-[#d4af37]/50 py-3 text-xs tracking-[0.2em] uppercase text-[#d4af37]"
            >
              Continue →
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="mb-1 block text-[10px] uppercase tracking-wider text-[#f5f1e8]/50">
                Full Name *
              </label>
              <input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border-b border-[#d4af37]/30 bg-transparent py-2 text-sm outline-none focus:border-[#d4af37]"
                required
              />
            </div>
            <div>
              <label htmlFor="guests" className="mb-1 block text-[10px] uppercase tracking-wider text-[#f5f1e8]/50">
                Number of Guests
              </label>
              <select
                id="guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full border-b border-[#d4af37]/30 bg-[#0b0f1a] py-2 text-sm"
              >
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
            <fieldset>
              <legend className="mb-2 text-[10px] uppercase tracking-wider text-[#f5f1e8]/50">Attendance *</legend>
              <div className="space-y-2 text-sm">
                <label className="flex items-center gap-2">
                  <input type="radio" name="status" checked={status === 'Yes'} onChange={() => setStatus('Yes')} className="accent-[#d4af37]" />
                  Yes, I will attend
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="status" checked={status === 'No'} onChange={() => setStatus('No')} className="accent-[#d4af37]" />
                  Sorry, I cannot attend
                </label>
              </div>
            </fieldset>
            {error && <p className="text-xs text-red-400">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full border border-[#d4af37]/50 py-3 text-xs tracking-[0.2em] uppercase text-[#d4af37] disabled:opacity-50"
            >
              {loading ? 'Sending…' : 'Send RSVP'}
            </button>
          </form>
        )}
      </div>
    </StepFrame>
  );
}
