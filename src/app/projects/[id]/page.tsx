import { notFound, redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { getProject } from '@/lib/store';

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) redirect('/login');
  const { id } = await params;
  const project = await getProject(id);
  if (!project) notFound();

  return (
    <main>
      <h1>{project.name}</h1>
      <p>Status: {project.status}</p>
    </main>
  );
}
