import { NextResponse } from 'next/server';
import { isAuthed } from '@/lib/auth';
import { mediaExtension, saveMedia } from '@/lib/content';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  if (!(await isAuthed())) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const type = (request.headers.get('content-type') || '').split(';')[0].trim();
  if (!mediaExtension(type)) return NextResponse.json({ error: 'unsupported_type' }, { status: 415 });
  const buf = Buffer.from(await request.arrayBuffer());
  if (buf.byteLength > 3 * 1024 * 1024) return NextResponse.json({ error: 'too_large' }, { status: 413 });
  const url = await saveMedia(buf, type);
  return NextResponse.json({ ok: true, url });
}
