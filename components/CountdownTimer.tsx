'use client';

import { useEffect, useState } from 'react';
import { wedding } from '@/data/wedding';

function getTimeLeft(target: Date) {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownTimer({ active }: { active: boolean }) {
  const target = new Date(wedding.date.iso);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(target));

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setTimeLeft(getTimeLeft(target)), 1000);
    return () => clearInterval(id);
  }, [active, target]);

  if (!active) return null;

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds },
  ];

  return (
    <div className="mt-10">
      <p className="mb-5 font-serif text-xl tracking-[0.2em] uppercase text-[#d4af37] sm:text-2xl md:text-3xl">
        Countdown to Our Wedding
      </p>
      <div className="flex justify-center gap-3 sm:gap-5">
        {units.map(({ label, value }) => (
          <div key={label} className="flex min-w-[52px] flex-col items-center sm:min-w-[64px]">
            <span className="font-serif text-2xl text-[#d4af37] sm:text-3xl md:text-4xl">{value}</span>
            <span className="mt-1 text-[9px] tracking-[0.2em] uppercase text-[#f5f1e8]/45 sm:text-[10px]">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
