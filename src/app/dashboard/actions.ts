'use server';

import { updateTag } from 'next/cache';
import { addProject } from '@/lib/store';

export async function createProject(formData: FormData) {
  const name = String(formData.get('name') ?? '').trim();
  if (name.length < 2) return;
  await addProject(name);
  // The user should see their new project immediately (read-your-writes).
  updateTag('projects');
}
