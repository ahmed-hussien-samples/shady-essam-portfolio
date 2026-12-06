import { NextResponse } from 'next/server';
import { isAuthed } from '@/lib/auth';
import { readMessages } from '@/lib/content';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await isAuthed())) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  return NextResponse.json({ messages: await readMessages() });
}
