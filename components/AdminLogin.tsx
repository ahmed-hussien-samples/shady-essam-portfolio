'use client';

import { useState, type FormEvent } from 'react';

export function AdminLogin() {
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get('password') || '');
    setBusy(true);
    setStatus('Checking…');
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ password })
    });
    if (res.ok) {
      location.reload();
      return;
    }
    setBusy(false);
    setStatus('That password did not work.');
  }

  return (
    <div className="login">
      <form className="login__card" onSubmit={onSubmit}>
        <h1>Admin</h1>
        <p>Shady Essam&apos;s portfolio. Enter the admin password.</p>
        <div className="field">
          <label htmlFor="pw">Password</label>
          <input id="pw" name="password" type="password" autoComplete="current-password" required />
        </div>
        <div className="form__status" aria-live="polite">
          {status}
        </div>
        <button className="btn btn--dark" type="submit" disabled={busy} style={{ width: '100%', justifyContent: 'center' }}>
          Sign in
        </button>
      </form>
    </div>
  );
}
