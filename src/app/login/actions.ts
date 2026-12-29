'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(formData: FormData) {
  if (formData.get('password') !== 'demo-password') redirect('/login?error=1');
  const store = await cookies();
  store.set('session', 'demo-token', { httpOnly: true, path: '/' });
  redirect(String(formData.get('next') || '/dashboard'));
}
