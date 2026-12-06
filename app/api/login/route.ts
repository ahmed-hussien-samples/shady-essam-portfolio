import { NextResponse } from 'next/server';
import { SESSION_COOKIE, sessionValue, verifyPassword } from '@/lib/auth';

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { password?: string };
  if (!verifyPassword(String(body.password || ''))) {
    return NextResponse.json({ error: 'bad_password' }, { status: 401 });
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: SESSION_COOKIE.name,
    value: sessionValue(),
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_COOKIE.maxAge
  });
  return response;
}
