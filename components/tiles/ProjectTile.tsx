import Link from 'next/link';
import { projects } from '@/content/site';
import { tintClass } from '@/lib/tint';
import { ProjectGraphic } from '@/components/graphics/ProjectGraphic';

export function ProjectTile({ slug }: { slug: string }) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project slug in tiles: ${slug}`);

  return (
    <div className={`${tintClass[project.tint]} flex h-full flex-col`}>
      <div className="relative mb-3 min-h-0 flex-1">
        <ProjectGraphic kind={project.graphic} />
        {project.badge && (
          <span className="text-ink absolute top-0 left-0 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-semibold shadow-sm">
            <span aria-hidden="true" className="bg-tint-strong size-1.5 rounded-full" />
            {project.badge}
          </span>
        )}
      </div>
      <h2 className="tile-label">
        <Link href={`/projects/${project.slug}/`} className="stretch-link">
          {project.tileTitle ?? project.title}
        </Link>
      </h2>
      <p className="tile-body mt-1 line-clamp-3">{project.summary}</p>
    </div>
  );
}
