import { NextResponse } from 'next/server';
import { saveRsvp } from '@/lib/db';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? '').trim();
    const guests = Number(body.guests ?? 1);
    const status = body.status === 'No' ? 'No' : body.status === 'Yes' ? 'Yes' : null;

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }
    if (!status) {
      return NextResponse.json({ error: 'Attendance status is required' }, { status: 400 });
    }
    if (guests < 1 || guests > 10) {
      return NextResponse.json({ error: 'Guests must be between 1 and 10' }, { status: 400 });
    }

    const record = await saveRsvp({ name, guests, status });
    return NextResponse.json({ success: true, record });
  } catch (err) {
    console.error('RSVP error:', err);
    return NextResponse.json({ error: 'Failed to save RSVP' }, { status: 500 });
  }
}
