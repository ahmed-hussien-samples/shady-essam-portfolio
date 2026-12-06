import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/app/globals.css';
import { Doc } from '@/components/Doc';

export const metadata: Metadata = {
  title: 'Shady Essam — Mobile app developer',
  description: 'Portfolio of Shady Essam, a mobile app developer in Alexandria, Egypt.',
  icons: { icon: '/favicon.svg' }
};

export default function EnLayout({ children }: { children: ReactNode }) {
  return <Doc lang="en">{children}</Doc>;
}
