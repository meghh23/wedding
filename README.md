# Luxury Cinematic Wedding Invitation

A premium Netflix-style wedding invitation experience built with **Next.js**, **Tailwind CSS**, **Framer Motion**, and **Supabase**.

## Features

- Cinematic full-screen intro with particles, falling flowers, and couple illustration
- Scene-by-scene scroll reveals (seal, date, time, venue, contact)
- RSVP system with Supabase / local JSON fallback
- Password-protected admin dashboard at `/admin`
- WhatsApp "Save the Date" floating button
- Print-ready QR code section
- Background music (starts after "Open Invitation" click)

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Deployed site URL (for QR & WhatsApp share) |
| `ADMIN_PASSWORD` | Password for `/admin` dashboard |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL (optional) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (optional) |

Without Supabase, RSVPs are stored in `data/rsvps.json` locally.

## Supabase Setup

1. Create a Supabase project
2. Run `supabase/schema.sql` in the SQL Editor
3. Add env vars to `.env.local` and Vercel

## Admin Dashboard

Visit `/admin` — default password is `wedding-admin` (set `ADMIN_PASSWORD` in env).

Features: summary stats, search, filter, sort, CSV export.

## Background Music (continuous loop)

1. Save your MP3 as **`public/music/wedding.mp3`**
2. See **`public/music/HOW_TO_ADD_MUSIC.md`** for full instructions
3. Music starts after the intro and **loops on repeat**

Default path is set in `data/wedding.ts` → `music.src`

## Customize Wedding Details

Edit `data/wedding.ts` — couple names, date, venue, contacts, WhatsApp message.

## Deploy to Vercel

```bash
npm run build
```

Push to GitHub and import in Vercel. Set all env variables in project settings.

## Wedding Details (Current)

- **Couple:** Megh & Diya
- **Date:** 07 July 2026, 10:00 AM
- **Venue:** Heritage Room, Hendon Town Hall, NW4 4AX
- **Contact:** 07447935018, 07440486626
