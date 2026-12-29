import { cookies } from 'next/headers';

export const SESSION_COOKIE = 'session';

export async function getSession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  return token === 'demo-token' ? { user: 'demo' } : null;
}
