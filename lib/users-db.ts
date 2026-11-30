import { getSql } from './db';

export interface User {
  id: number;
  email: string;
  name: string;
  passwordHash: string;
}

interface UserRow {
  id: number;
  email: string;
  name: string;
  password_hash: string;
}

/** Finds a leader account by email (case-insensitive). Returns undefined when there is none. */
export async function getUserByEmail(email: string): Promise<User | undefined> {
  const sql = getSql();
  const rows = (await sql`
    SELECT id, email, name, password_hash
    FROM users
    WHERE lower(email) = lower(${email})
    LIMIT 1
  `) as UserRow[];
  const row = rows[0];
  return row
    ? { id: row.id, email: row.email, name: row.name, passwordHash: row.password_hash }
    : undefined;
}
