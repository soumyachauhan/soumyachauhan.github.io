import Link from 'next/link';
import { projects } from '@/content/site';
import { tintClass } from '@/lib/tint';

export function ProjectTile({ slug }: { slug: string }) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project slug in tiles: ${slug}`);

  return (
    <div className={`${tintClass[project.tint]} flex h-full flex-col`}>
      <div className="min-h-0 flex-1" />
      <h2 className="tile-label">
        <Link href={`/projects/${project.slug}/`} className="stretch-link">
          {project.tileTitle ?? project.title}
        </Link>
      </h2>
      <p className="tile-body mt-1 line-clamp-3">{project.summary}</p>
    </div>
  );
}
