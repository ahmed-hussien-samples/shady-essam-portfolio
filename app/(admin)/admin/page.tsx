import { AdminClient } from '@/components/AdminClient';
import { AdminLogin } from '@/components/AdminLogin';
import { isAuthed } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const authed = await isAuthed();
  return authed ? <AdminClient /> : <AdminLogin />;
}
