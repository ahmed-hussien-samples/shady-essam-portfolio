import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/app/globals.css';
import { Doc } from '@/components/Doc';

export const metadata: Metadata = {
  title: 'شادي عصام — مطوّر تطبيقات موبايل',
  description: 'بورتفوليو شادي عصام، مطوّر تطبيقات موبايل في الإسكندرية، مصر.',
  icons: { icon: '/favicon.svg' }
};

export default function ArLayout({ children }: { children: ReactNode }) {
  return <Doc lang="ar">{children}</Doc>;
}
