import { Pool } from 'pg';

/**
 * One connection pool per process, built from DATABASE_URL.
 *
 * The app runs as a long-lived Node server (Render web service), so a small
 * pool is all a single-user portfolio needs. The Neon pooled endpoint already
 * sits in front of PgBouncer, so `max` stays low and connections are recycled.
 *
 * libpq-style parameters that node-postgres does not understand
 * (`channel_binding`) are stripped; `sslmode` is turned into an explicit
 * `ssl` option so a managed certificate chain never breaks the connection.
 */
let pool: Pool | null = null;

function buildConfig() {
  const raw = process.env.DATABASE_URL;
  if (!raw) throw new Error('DATABASE_URL is not set');
  let connectionString = raw;
  let ssl: { rejectUnauthorized: boolean } | undefined;
  try {
    const url = new URL(raw);
    const sslmode = url.searchParams.get('sslmode');
    url.searchParams.delete('sslmode');
    url.searchParams.delete('channel_binding');
    connectionString = url.toString();
    if (sslmode && sslmode !== 'disable') ssl = { rejectUnauthorized: false };
  } catch {
    // Not a parseable URL: hand it to node-postgres untouched.
  }
  return {
    connectionString,
    ssl,
    max: 3,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 10_000
  };
}

export function getPool(): Pool {
  if (!pool) {
    pool = new Pool(buildConfig());
    // A pool error (idle client dropped by the server) must not take the
    // process down; the next query opens a fresh connection.
    pool.on('error', (err) => console.error('[db] idle client error:', err.message));
  }
  return pool;
}
