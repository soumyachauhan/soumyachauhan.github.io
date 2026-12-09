import Link from 'next/link';
import { nav, site } from '@/content/site';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-page/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between px-4 sm:px-6">
        <Link href="/" className="-mx-2 flex min-h-11 items-center px-2 text-[15px] font-semibold">
          {site.name}
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-11 items-center rounded-full px-4 text-[15px] font-medium text-ink transition-colors hover:bg-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
