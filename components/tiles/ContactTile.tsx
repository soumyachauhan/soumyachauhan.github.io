import { site } from '@/content/site';
import { isPlaceholder } from '@/lib/placeholder';

const buttons = [
  { label: 'Email', href: `mailto:${site.links.email}`, value: site.links.email },
  { label: 'GitHub', href: site.links.github, value: site.links.github },
  { label: 'LinkedIn', href: site.links.linkedin, value: site.links.linkedin },
];

const button =
  'inline-flex min-h-11 items-center rounded-full bg-white px-5 text-[15px] font-semibold text-ink transition-transform hover:scale-[1.03]';

export function ContactTile({ heading }: { heading: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center text-white">
      <h2 className="text-[36px] leading-none font-bold tracking-tight sm:text-[44px]">
        {heading}
      </h2>
      <ul className="mt-6 flex flex-wrap justify-center gap-3">
        {buttons.map((b) => (
          <li key={b.label}>
            {isPlaceholder(b.value) ? (
              <span
                className={`${button} opacity-70`}
                title="Add this link in content/site.ts"
              >
                {b.label}
              </span>
            ) : (
              <a href={b.href} className={button}>
                {b.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
