'use client';

import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { CinematicIntro } from '@/components/intro/CinematicIntro';
import { BackgroundMusic } from '@/components/BackgroundMusic';
import { GoldenParticles } from '@/components/effects/GoldenParticles';
import { FallingFlowers } from '@/components/effects/FallingFlowers';
import { TapHint } from '@/components/journey/StepFrame';
import {
  SealStep,
  DateStep,
  TimeStep,
  VenueStep,
  ContactStep,
  EndingStep,
  ThankYouStep,
  FinalEndingStep,
} from '@/components/journey/JourneySteps';
import { RsvpStep } from '@/components/journey/RsvpStep';
import { InvitationDownloadStep } from '@/components/journey/InvitationDownloadStep';

type StepId =
  | 'intro'
  | 'seal'
  | 'date'
  | 'time'
  | 'venue'
  | 'contact'
  | 'ending'
  | 'rsvp'
  | 'invitation'
  | 'thanks'
  | 'finale';

const TAP_STEPS: StepId[] = ['seal', 'date', 'time', 'venue', 'contact', 'ending'];

export function ClickThroughJourney() {
  const [step, setStep] = useState<StepId>('intro');
  const [introReady, setIntroReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIntroReady(true), 3200);
    return () => clearTimeout(t);
  }, []);

  const advance = useCallback(() => {
    const order: StepId[] = [
      'intro', 'seal', 'date', 'time', 'venue', 'contact', 'ending', 'rsvp', 'invitation', 'thanks', 'finale',
    ];
    const idx = order.indexOf(step);
    if (idx < order.length - 1) setStep(order[idx + 1]);
  }, [step]);

  const handleScreenClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('[data-no-advance]')) return;
    if (!TAP_STEPS.includes(step)) return;
    advance();
  };

  const handleIntroOpen = () => {
    setStep('seal');
  };

  const renderStep = () => {
    switch (step) {
      case 'seal':
        return <SealStep active />;
      case 'date':
        return <DateStep active />;
      case 'time':
        return <TimeStep active />;
      case 'venue':
        return <VenueStep active />;
      case 'contact':
        return <ContactStep active />;
      case 'ending':
        return <EndingStep active />;
      case 'rsvp':
        return <RsvpStep active onComplete={() => setStep('invitation')} />;
      case 'invitation':
        return <InvitationDownloadStep active onComplete={() => setStep('thanks')} />;
      case 'thanks':
        return <ThankYouStep active onSkip={() => setStep('finale')} />;
      case 'finale':
        return <FinalEndingStep active />;
      default:
        return null;
    }
  };

  return (
    <div
      className="relative h-[100dvh] overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at center, #141b2d 0%, #0b0f1a 70%)' }}
      onClick={handleScreenClick}
      role="presentation"
    >
      <BackgroundMusic />
      <GoldenParticles />
      <FallingFlowers active={step !== 'intro'} />

      <AnimatePresence mode="wait">
        {step === 'intro' && (
          <CinematicIntro key="intro" onOpen={handleIntroOpen} showTapHint={introReady} />
        )}
      </AnimatePresence>

      {step !== 'intro' && (
        <div key={step} className="relative h-full w-full">
          {renderStep()}
        </div>
      )}

      {TAP_STEPS.includes(step) && <TapHint visible />}
    </div>
  );
}
