import { site } from '@/content/site';
import { withBase } from '@/lib/placeholder';

export function HeroTile() {
  return (
    <div className="flex h-full items-center gap-4 sm:gap-6">
      <div className="bg-brand/10 grid size-24 shrink-0 place-items-center overflow-hidden rounded-[22px] sm:size-36">
        {site.portrait ? (
          // eslint-disable-next-line @next/next/no-img-element -- static export, unoptimized images
          <img
            src={withBase(site.portrait)}
            alt={`Portrait of ${site.name}`}
            className="size-full object-cover"
          />
        ) : (
          <svg viewBox="0 0 100 100" aria-hidden="true" className="size-full">
            <defs>
              <linearGradient id="portrait-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="var(--color-blue-soft)" />
                <stop offset="1" stopColor="var(--color-lilac-soft)" />
              </linearGradient>
            </defs>
            <rect width="100" height="100" fill="url(#portrait-bg)" />
            <circle
              cx="50"
              cy="38"
              r="15"
              fill="var(--color-lilac-strong)"
              opacity="0.55"
            />
            <path
              d="M18 100c0-19 14-32 32-32s32 13 32 32z"
              fill="var(--color-blue-strong)"
              opacity="0.55"
            />
          </svg>
        )}
      </div>
      <div className="min-w-0">
        <h1 className="text-brand text-[28px] leading-[1.1] font-bold tracking-tight sm:text-[40px]">
          {site.name}
        </h1>
        <p className="text-muted mt-2 text-[15px] leading-[21px]">{site.tagline}</p>
      </div>
    </div>
  );
}
