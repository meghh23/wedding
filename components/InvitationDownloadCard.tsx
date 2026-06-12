'use client';

import { wedding } from '@/data/wedding';

interface Props {
  captureId?: string;
  className?: string;
}

/** Static invitation card — no animation, no QR. Used for preview & PDF download. */
export function InvitationDownloadCard({ captureId, className = '' }: Props) {
  return (
    <div
      id={captureId}
      className={`invitation-download-card ${className}`}
      style={{
        background: 'linear-gradient(160deg, #141b2d 0%, #0b0f1a 100%)',
        padding: '28px 24px',
        borderRadius: '4px',
      }}
    >
      <div
        style={{
          border: '2px solid #d4af37',
          background: '#0b0f1a',
          padding: '36px 28px',
          textAlign: 'center',
          color: '#f5f1e8',
          fontFamily: 'Georgia, "Cormorant Garamond", serif',
        }}
      >
        <p style={{ fontSize: '28px', margin: '0 0 16px' }} aria-hidden="true">
          💍
        </p>

        <div style={{ borderBottom: '1px solid rgba(212,175,55,0.3)', paddingBottom: '20px', marginBottom: '20px' }}>
          <p style={{ fontSize: '11px', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#d4af37', margin: 0 }}>
            Wedding Invitation
          </p>
        </div>

        <p style={{ fontSize: '13px', color: 'rgba(245,241,232,0.7)', margin: '0 0 8px', letterSpacing: '0.05em' }}>
          Together with their families
        </p>

        <h1 style={{ fontSize: '40px', fontWeight: 300, color: '#d4af37', margin: '12px 0', lineHeight: 1.2 }}>
          {wedding.couple.display}
        </h1>

        <p style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(245,241,232,0.6)', margin: '16px 0' }}>
          request the pleasure of your company
        </p>

        <div style={{ margin: '28px 0' }}>
          <p style={{ fontSize: '26px', color: '#f5f1e8', margin: '0 0 6px' }}>{wedding.date.display}</p>
          <p style={{ fontSize: '16px', color: '#d4af37', margin: 0 }}>{wedding.time.display}</p>
        </div>

        <div style={{ borderTop: '1px solid rgba(212,175,55,0.2)', borderBottom: '1px solid rgba(212,175,55,0.2)', padding: '22px 0', fontSize: '14px' }}>
          <p style={{ fontSize: '20px', margin: '0 0 6px', color: '#f5f1e8' }}>{wedding.venue.room}</p>
          <p style={{ margin: '0 0 4px' }}>{wedding.venue.name}</p>
          <p style={{ margin: 0, color: 'rgba(245,241,232,0.6)', fontSize: '12px' }}>{wedding.venue.address}</p>
        </div>

        <p style={{ fontSize: '15px', fontStyle: 'italic', color: 'rgba(245,241,232,0.7)', margin: '24px 0 20px' }}>
          {wedding.endingLine}
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', fontSize: '12px', color: 'rgba(245,241,232,0.5)' }}>
          {wedding.contact.map((phone) => (
            <span key={phone}>{phone}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
