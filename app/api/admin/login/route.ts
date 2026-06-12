import { NextResponse } from 'next/server';
import { setAdminSession, verifyPassword } from '@/lib/admin-auth';

export async function POST(request: Request) {
  try {
    const { password } = await request.json();
    if (!verifyPassword(String(password ?? ''))) {
      return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
    }
    await setAdminSession();
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Login failed' }, { status: 500 });
  }
}
