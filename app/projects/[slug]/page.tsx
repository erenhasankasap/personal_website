import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { getAllProjects } from '../../../lib/content';
import { Resources } from '../../../components/ProjectCard';
import { Comparison } from '../../../components/ProjectFigures';
import FuzzyLab from '../../../components/FuzzyLab';
import MazeLab from '../../../components/MazeLab';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllProjects().filter(p => p.content && p.link).map(p => ({ slug: p.link.split('/').pop() }));
}

function study(slug: string) {
  return getAllProjects().find(p => p.content && p.link === '/projects/' + slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const { title, description, link } = study((await params).slug);
  return { title, description, openGraph: { title, description, url: link, type: 'article' } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = study(slug);
  return (
    <main className="max-w-4xl mx-auto px-5 py-10 sm:py-14">
      <Link href="/projects" className="text-accent hover:underline">← All projects</Link>
      <h1 className="mt-6 mb-4 text-3xl sm:text-5xl font-bold tracking-tight">{project.title}</h1>
      <p className="max-w-2xl text-lg text-secondary">{project.description}</p>
      <div className="flex flex-wrap gap-3 my-6 items-center">
        <Resources {...project}/>
        <span className="text-sm text-secondary">{project.techStack.join(' · ')}</span>
      </div>
      {slug === 'fuzzy-logic-rag-retrieval' && <FuzzyLab />}
      {slug === 'credit-card-default-prediction' && <Comparison />}
      {slug === 'maze-solver' && <MazeLab />}
      <article className="prose prose-lg mt-10 max-w-[68ch]">
        <ReactMarkdown>{project.content}</ReactMarkdown>
      </article>
    </main>
  );
}
