'use client';

import { filters, projects } from '@/content/site';
import { useFilter } from './FilterProvider';

export function FilterBar() {
  const { active, setActive } = useFilter();
  const count =
    active === 'all'
      ? projects.length
      : projects.filter((p) => p.categories.includes(active)).length;

  return (
    <div id="work" className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1">
      <p id="filter-label" className="tile-eyebrow">
        Filter work
      </p>
      <div role="group" aria-labelledby="filter-label" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={active === f.id}
            onClick={() => setActive(f.id)}
            className="text-ink aria-pressed:bg-ink min-h-11 rounded-full bg-white px-5 text-[15px] font-semibold transition-colors hover:bg-white/60 aria-pressed:text-white"
          >
            {f.label}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        Showing {count} {count === 1 ? 'project' : 'projects'}
      </p>
    </div>
  );
}
