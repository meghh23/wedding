import { NextResponse } from 'next/server';
import { getAllRsvps, recordsToCsv, summarizeRsvps } from '@/lib/db';
import { isAdminAuthenticated } from '@/lib/admin-auth';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const format = searchParams.get('format');

  const records = await getAllRsvps();

  if (format === 'csv') {
    const csv = recordsToCsv(records);
    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="wedding-rsvps.csv"',
      },
    });
  }

  return NextResponse.json({
    records,
    summary: summarizeRsvps(records),
  });
}
