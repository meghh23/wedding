export interface RsvpRecord {
  id: string;
  name: string;
  guests: number;
  status: 'Yes' | 'No';
  timestamp: string;
}

export interface RsvpInput {
  name: string;
  guests: number;
  status: 'Yes' | 'No';
}

export interface RsvpSummary {
  totalRsvps: number;
  attending: number;
  notAttending: number;
  totalGuestsExpected: number;
}

export async function saveRsvp(input: RsvpInput): Promise<RsvpRecord> {
  const record: RsvpRecord = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    guests: input.guests,
    status: input.status,
    timestamp: new Date().toISOString(),
  };

  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const { createClient } = await import('@supabase/supabase-js');
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
    );
    const { error } = await supabase.from('rsvps').insert({
      id: record.id,
      name: record.name,
      guests: record.guests,
      status: record.status,
      timestamp: record.timestamp,
    });
    if (error) throw new Error(error.message);
    return record;
  }

  const { promises: fs } = await import('fs');
  const path = await import('path');
  const filePath = path.join(process.cwd(), 'data', 'rsvps.json');
  let existing: RsvpRecord[] = [];
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    existing = JSON.parse(raw) as RsvpRecord[];
  } catch {
    existing = [];
  }
  existing.push(record);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2));
  return record;
}

export async function getAllRsvps(): Promise<RsvpRecord[]> {
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const { createClient } = await import('@supabase/supabase-js');
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
    );
    const { data, error } = await supabase
      .from('rsvps')
      .select('*')
      .order('timestamp', { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as RsvpRecord[];
  }

  const { promises: fs } = await import('fs');
  const path = await import('path');
  const filePath = path.join(process.cwd(), 'data', 'rsvps.json');
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(raw) as RsvpRecord[];
  } catch {
    return [];
  }
}

export function summarizeRsvps(records: RsvpRecord[]): RsvpSummary {
  const attending = records.filter((r) => r.status === 'Yes');
  const notAttending = records.filter((r) => r.status === 'No');
  return {
    totalRsvps: records.length,
    attending: attending.length,
    notAttending: notAttending.length,
    totalGuestsExpected: attending.reduce((sum, r) => sum + r.guests, 0),
  };
}

export function recordsToCsv(records: RsvpRecord[]): string {
  const header = 'Name,Guests,Attendance,Submission Time';
  const rows = records.map(
    (r) =>
      `"${r.name.replace(/"/g, '""')}",${r.guests},${r.status},"${new Date(r.timestamp).toLocaleString()}"`,
  );
  return [header, ...rows].join('\n');
}
