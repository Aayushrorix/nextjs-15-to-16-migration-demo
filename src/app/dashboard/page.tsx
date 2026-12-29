import Image from 'next/image';
import Link from 'next/link';
import { unstable_cache } from 'next/cache';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { listProjects } from '@/lib/store';
import { createProject } from './actions';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const getProjects = unstable_cache(listProjects, ['projects'], { tags: ['projects'] });

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) redirect('/login');
  const projects = await getProjects();

  return (
    <main>
      <Image src="/img/logo.png?v=2" alt="Projects" width={48} height={48} priority />
      <Image src="https://images.example-cdn.com/team.png" alt="Team" width={48} height={48} unoptimized />
      <h1>Projects</h1>
      <ul>
        {projects.map((p) => (
          <li key={p.id}>
            <Link href={`/projects/${p.id}`}>{p.name}</Link> ({p.status})
          </li>
        ))}
      </ul>
      <form action={createProject}>
        <input name="name" placeholder="New project" />
        <button type="submit">Add</button>
      </form>
    </main>
  );
}
