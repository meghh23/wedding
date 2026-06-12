import { Suspense } from 'react';
import InvitationClient from './InvitationClient';

export default function InvitationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0b0f1a]" />}>
      <InvitationClient />
    </Suspense>
  );
}
