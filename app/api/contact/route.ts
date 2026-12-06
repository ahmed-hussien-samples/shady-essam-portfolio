import { NextResponse } from 'next/server';
import { addMessage } from '@/lib/content';

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as Record<string, string>;
  const name = String(body.name || '').slice(0, 120).trim();
  const email = String(body.email || '').slice(0, 160).trim();
  const message = String(body.message || '').slice(0, 4000).trim();
  if (!name || !email || !message) return NextResponse.json({ error: 'missing_fields' }, { status: 400 });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return NextResponse.json({ error: 'bad_email' }, { status: 400 });
  await addMessage({ name, email, message, at: new Date().toISOString() });
  return NextResponse.json({ message: 'Thank you. Your message is in.' });
}
