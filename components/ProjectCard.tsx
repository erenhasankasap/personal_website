import Link from 'next/link';
import type { Project } from '../lib/content';
import { Preview } from './ProjectFigures';

export function Resources({ github, demo }: Pick<Project, 'github' | 'demo'>) {
  return <>
    {demo && <a className="action" href={demo} target="_blank" rel="noopener noreferrer">Live Demo</a>}
    {github && <a className="action" href={github} target="_blank" rel="noopener noreferrer">Source Code</a>}
  </>;
}

export default function ProjectCard(project: Project & { compact: boolean }) {
  const { title, description, techStack, link, compact, featured, generalPurpose, myRole } = project;
  return (
    <article className="flex items-center justify-between gap-8 py-6">
      <div className="max-w-2xl">
        <h3 className="text-xl md:text-2xl font-semibold tracking-tight">
          {link ? <Link className="hover:text-accent hover:underline" href={link}>{title} <span aria-hidden className="text-accent">↗</span></Link> : title}
        </h3>
        <p className="text-secondary mt-2 leading-relaxed">{description}</p>
        <p className="text-sm mt-3 font-medium text-accent">{techStack.join(' · ')}</p>
        {!compact && <>
          {generalPurpose && <details className="mt-3">
            <summary className="cursor-pointer font-medium">Project notes</summary>
            <h4 className="mt-3 font-semibold">General Purpose</h4>
            <p className="text-secondary">{generalPurpose}</p>
            <h4 className="mt-3 font-semibold">My Role</h4>
            <p className="text-secondary">{myRole}</p>
          </details>}
          {(project.github || link) && <div className="flex flex-wrap gap-3 mt-4">
            {link && <Link className="action" href={link}>View Case Study</Link>}
            <Resources {...project} />
          </div>}
        </>}
      </div>
      {featured && <Preview link={link} />}
    </article>
  );
}
