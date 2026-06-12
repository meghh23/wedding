export const wedding = {
  couple: {
    partner1: 'Megh',
    partner2: 'Diya',
    display: 'Megh & Diya',
    monogram: 'M&D',
  },
  date: {
    iso: '2026-07-07T10:00:00',
    display: '07 July 2026',
    short: '7 July 2026',
    weekday: 'Tuesday',
  },
  time: {
    display: '10:00 AM',
    hour: 10,
    minute: 0,
  },
  venue: {
    room: 'Heritage Room',
    name: 'Hendon Town Hall',
    address: 'The Burroughs, Hendon, London NW4 4AX',
    postcode: 'NW4 4AX',
    full: 'Heritage Room, Hendon Town Hall, NW4 4AX',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Heritage+Room,+Hendon+Town+Hall,+NW4+4AX',
  },
  contact: ['07447935018', '07440486626'],
  endingLine: 'A moment worth sharing forever.',
  introLine: 'Together with our families,\nwe invite you to celebrate the wedding of',
  music: {
    /** Place your MP3 file at: public/music/wedding.mp3 */
    src: '/music/wedding.mp3',
  },
  /** Pre-made PDF at public/wedding-invitation.pdf — downloaded as WEDDING.pdf */
  invitationPdf: '/wedding-invitation.pdf',
  invitationPdfFilename: 'WEDDING.pdf',
  whatsapp: {
    message: `You're invited to a wedding 💍

Megh & Diya

📅 07 July 2026
🕙 10:00 AM
📍 Heritage Room, Hendon Town Hall

We would love to see you there ❤️`,
  },
} as const;

export function getSiteUrl(origin?: string) {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ??
    origin ??
    'https://your-wedding-site.vercel.app'
  );
}

export function getInvitationUrl(origin?: string) {
  const base = getSiteUrl(origin);
  return `${base.replace(/\/$/, '')}/invitation`;
}
