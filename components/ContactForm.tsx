'use client';

import { useState, type FormEvent } from 'react';
import type { Lang } from '@/lib/i18n';

export function ContactForm({ lang }: { lang: Lang }) {
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setBusy(true);
    setStatus(lang === 'ar' ? 'بيتبعت…' : 'Sending…');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(data)
      });
      const out = (await res.json().catch(() => ({}))) as { message?: string; error?: string };
      if (!res.ok) throw new Error(out.error || 'failed');
      form.reset();
      setStatus(out.message || (lang === 'ar' ? 'وصلت، شكرًا.' : 'Thank you. Your message is in.'));
    } catch {
      setStatus(
        lang === 'ar' ? 'ماوصلتش. جرّب تاني أو استخدم الإيميل.' : 'That did not go through. Try again, or use the email link.'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="c-name">{lang === 'ar' ? 'الاسم' : 'Name'}</label>
        <input id="c-name" name="name" required autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="c-email">{lang === 'ar' ? 'الإيميل' : 'Email'}</label>
        <input id="c-email" name="email" type="email" required autoComplete="email" />
      </div>
      <div className="field">
        <label htmlFor="c-msg">{lang === 'ar' ? 'الرسالة' : 'Message'}</label>
        <textarea id="c-msg" name="message" required />
      </div>
      <div className="form__status" aria-live="polite">
        {status}
      </div>
      <button className="btn btn--dark" type="submit" disabled={busy}>
        {lang === 'ar' ? 'إرسال' : 'Send message'}
      </button>
    </form>
  );
}
