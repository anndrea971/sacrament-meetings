import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { authConfig } from './auth.config';
import { getUserByEmail } from './lib/users-db';

const CredentialsSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1).max(200),
});

// Compared against when the email is unknown, so a wrong email and a wrong password take about as long.
const DUMMY_HASH = '$2b$12$2gnXCW5ZcvCPFJquD8Supe30qh9bwpiuVshQ.KBIIxIcoGrVYezlu';

export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  session: { strategy: 'jwt', maxAge: 60 * 60 * 8 }, // stay signed in for 8 hours
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = CredentialsSchema.safeParse(credentials);
        if (!parsed.success) {
          return null;
        }

        const { email, password } = parsed.data;
        const user = await getUserByEmail(email);
        const passwordsMatch = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);

        if (!user || !passwordsMatch) {
          return null;
        }
        // Only what the session needs. The hash never leaves the server.
        return { id: String(user.id), name: user.name, email: user.email };
      },
    }),
  ],
});
