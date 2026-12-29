export type Project = { id: string; name: string; status: 'active' | 'done'; owner: string };

const projects: Project[] = [
  { id: '1', name: 'Website redesign', status: 'active', owner: 'demo' },
  { id: '2', name: 'Mobile app launch', status: 'active', owner: 'demo' },
  { id: '3', name: 'Q4 report', status: 'done', owner: 'demo' },
];

export async function listProjects() {
  return projects;
}

export async function getProject(id: string) {
  return projects.find((p) => p.id === id);
}

export async function addProject(name: string) {
  const project: Project = { id: String(projects.length + 1), name, status: 'active', owner: 'demo' };
  projects.push(project);
  return project;
}
