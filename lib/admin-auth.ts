import { cookies } from 'next/headers';

const COOKIE_NAME = 'wedding_admin_session';
const SESSION_VALUE = 'authenticated';

export function verifyPassword(password: string): boolean {
  const expected = process.env.ADMIN_PASSWORD ?? 'wedding-admin';
  return password === expected;
}

export async function setAdminSession() {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, SESSION_VALUE, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24,
    path: '/',
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE_NAME)?.value === SESSION_VALUE;
}
