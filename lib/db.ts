import { neon } from '@neondatabase/serverless';

/** One place that opens the Neon connection, so every query helper fails the same clear way. */
export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      'DATABASE_URL is not set. Run "vercel env pull .env.local" and restart the dev server.',
    );
  }
  return neon(url);
}
