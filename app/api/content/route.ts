import { NextResponse } from 'next/server';
import { isAuthed } from '@/lib/auth';
import { readContent, writeContent, type Content } from '@/lib/content';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json(await readContent(), { headers: { 'cache-control': 'no-store' } });
}

export async function POST(request: Request) {
  if (!(await isAuthed())) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const text = await request.text();
  if (text.length > 512 * 1024) return NextResponse.json({ error: 'too_large' }, { status: 413 });
  let parsed: Content;
  try {
    parsed = JSON.parse(text) as Content;
  } catch {
    return NextResponse.json({ error: 'bad_json' }, { status: 400 });
  }
  const saved = await writeContent(parsed);
  return NextResponse.json({ ok: true, updatedAt: saved.updatedAt });
}
