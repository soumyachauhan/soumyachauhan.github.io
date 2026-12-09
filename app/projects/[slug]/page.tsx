import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { projects } from '@/content/site';
import { getProject } from '@/lib/content';
import { isPlaceholder } from '@/lib/placeholder';
import { tintClass } from '@/lib/tint';
import { ProjectGraphic } from '@/components/graphics/ProjectGraphic';

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}/` },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/projects/${slug}/`,
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const { data, body } = getProject(slug);
  const links = data.links ?? [];
  const neighbours = [
    {
      label: 'Previous project',
      project: projects[(index - 1 + projects.length) % projects.length],
    },
    { label: 'Next project', project: projects[(index + 1) % projects.length] },
  ];

  return (
    <div className={`${tintClass[project.tint]} mx-auto max-w-[860px]`}>
      <Link
        href="/#work"
        className="-ml-2 inline-flex min-h-11 items-center px-2 text-[15px] font-semibold"
      >
        ← All work
      </Link>

      <header className="rounded-tile bg-tint-soft mt-2 overflow-hidden p-8 sm:p-12">
        <p className="tile-eyebrow">{project.tags.join(' · ')}</p>
        <h1 className="mt-3 text-[34px] leading-[1.1] font-bold tracking-tight sm:text-[48px]">
          {project.title}
        </h1>
        <p className="text-muted mt-4 max-w-[52ch] text-[19px] leading-8">
          {project.summary}
        </p>
        <div className="mt-8 h-20 max-w-[320px]">
          <ProjectGraphic kind={project.graphic} />
        </div>
      </header>

      <article className="prose-case rounded-tile bg-tile mt-4 p-8 sm:p-12">
        <MDXRemote source={body} />
        {links.length > 0 && (
          <>
            <h2>Links</h2>
            <ul>
              {links.map((link) => (
                <li key={link.label}>
                  {isPlaceholder(link.href) ? (
                    <span className="text-muted">{link.label}</span>
                  ) : (
                    <a href={link.href}>{link.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
      </article>

      <nav aria-label="More projects" className="mt-4 grid gap-4 sm:grid-cols-2">
        {neighbours.map(({ label, project: other }) => (
          <Link
            key={label}
            href={`/projects/${other.slug}/`}
            className={`${tintClass[other.tint]} rounded-tile bg-tint-soft flex min-h-24 flex-col justify-center px-7 py-5 transition-transform hover:-translate-y-1`}
          >
            <span className="tile-eyebrow">{label}</span>
            <span className="tile-label mt-1">{other.title}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
