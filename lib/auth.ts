import crypto from 'node:crypto';
import { cookies } from 'next/headers';

const COOKIE = 'se_sess';
const MAX_AGE = 60 * 60 * 12; // 12 hours

/** Stored as pbkdf2$iterations$saltHex$hashHex, set with ADMIN_PASSWORD_HASH. */
export function verifyPassword(password: string): boolean {
  const stored = process.env.ADMIN_PASSWORD_HASH;
  if (stored) {
    const [scheme, iterStr, saltHex, hashHex] = stored.split('$');
    if (scheme !== 'pbkdf2' || !saltHex || !hashHex) return false;
    const iterations = Number(iterStr) || 100000;
    const got = crypto.pbkdf2Sync(password, Buffer.from(saltHex, 'hex'), iterations, 32, 'sha256');
    const want = Buffer.from(hashHex, 'hex');
    return got.length === want.length && crypto.timingSafeEqual(got, want);
  }
  // Local development fallback only: set ADMIN_PASSWORD_HASH in production.
  const plain = process.env.ADMIN_PASSWORD || 'shady-preview';
  return password === plain;
}

function sign(value: string): string {
  const secret = process.env.SESSION_SECRET || 'dev-secret-change-me';
  return crypto.createHmac('sha256', secret).update(value).digest('hex');
}

export function sessionValue(): string {
  const exp = String(Date.now() + MAX_AGE * 1000);
  return `${exp}.${sign(exp)}`;
}

export function sessionIsValid(value: string | undefined): boolean {
  if (!value) return false;
  const [exp, sig] = value.split('.');
  if (!exp || !sig) return false;
  if (Number(exp) < Date.now()) return false;
  const expected = sign(exp);
  if (expected.length !== sig.length) return false;
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(sig));
}

export async function isAuthed(): Promise<boolean> {
  const jar = await cookies();
  return sessionIsValid(jar.get(COOKIE)?.value);
}

export const SESSION_COOKIE = { name: COOKIE, maxAge: MAX_AGE };
