import Link from 'next/link';
import ProjectCard from './ProjectCard';
import { getAllProjects } from '../lib/content';

export default function ProjectsSection({ featured = false }: { featured?: boolean }) {
  const projects = getAllProjects().filter(project => !featured || project.featured);
  return (
    <section className="py-8 px-6 max-w-5xl mx-auto">
      <div className="flex items-baseline justify-between flex-wrap gap-2 mb-5">
        {featured ? <>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Featured projects</h2>
          <Link href="/projects" className="text-accent font-medium hover:underline">All projects →</Link>
        </> : <h1 className="text-4xl font-bold tracking-tight">Projects</h1>}
      </div>
      <div className="divide-y divide-primary/15 border-y border-primary/15">
        {projects.map(project => <ProjectCard key={project.id} {...project} compact={featured} />)}
      </div>
    </section>
  );
}
