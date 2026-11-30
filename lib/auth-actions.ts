'use server';

import { headers } from 'next/headers';
import { AuthError } from 'next-auth';
import { signIn, signOut } from '@/auth';

const DEFAULT_REDIRECT = '/meetings';

/** Only send people back to a page on this same site (blocks "open redirect" links). */
async function safeRedirect(raw: FormDataEntryValue | null): Promise<string> {
  if (typeof raw !== 'string' || raw === '') {
    return DEFAULT_REDIRECT;
  }
  try {
    const host = (await headers()).get('host');
    const url = new URL(raw, `http://${host}`);
    if (url.host !== host || url.pathname.startsWith('/login')) {
      return DEFAULT_REDIRECT;
    }
    return `${url.pathname}${url.search}`;
  } catch {
    return DEFAULT_REDIRECT;
  }
}

export async function authenticate(
  _prevState: string | undefined,
  formData: FormData,
): Promise<string | undefined> {
  const redirectTo = await safeRedirect(formData.get('redirectTo'));

  try {
    await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return error.type === 'CredentialsSignin'
        ? 'Invalid email or password.'
        : 'Something went wrong. Please try again.';
    }
    throw error; // a successful sign-in redirects by throwing, so let Next.js handle it
  }
}

export async function signOutAction(): Promise<void> {
  await signOut({ redirectTo: '/' });
}
