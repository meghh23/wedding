'use client';

import { useEffect, useRef } from 'react';
import { wedding } from '@/data/wedding';

/** Hidden background music — no UI. Uses phone/system volume. Loops continuously. */
export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const startedRef = useRef(false);

  const play = async () => {
    if (startedRef.current) return;
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = true;
    audio.volume = 1;
    try {
      await audio.play();
      startedRef.current = true;
    } catch {
      /* blocked until user interacts — listener below will retry */
    }
  };

  useEffect(() => {
    play();

    const unlock = () => {
      if (!startedRef.current) play();
    };

    document.addEventListener('pointerdown', unlock);
    document.addEventListener('touchstart', unlock);

    return () => {
      document.removeEventListener('pointerdown', unlock);
      document.removeEventListener('touchstart', unlock);
    };
  }, []);

  const handleEnded = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  };

  return (
    <audio
      ref={audioRef}
      loop
      autoPlay
      playsInline
      preload="auto"
      src={wedding.music.src}
      onEnded={handleEnded}
      aria-hidden="true"
      className="hidden"
    />
  );
}
