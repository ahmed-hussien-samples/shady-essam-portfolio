import { NextResponse } from 'next/server';
import { readMedia } from '@/lib/content';

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const found = await readMedia(name);
  if (!found) return new NextResponse('not found', { status: 404 });
  return new NextResponse(new Uint8Array(found.buf), {
    headers: {
      'content-type': found.type,
      'cache-control': 'public, max-age=31536000, immutable',
      'x-content-type-options': 'nosniff'
    }
  });
}
