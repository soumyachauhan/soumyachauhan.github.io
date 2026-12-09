import Link from 'next/link';
import { nav, site } from '@/content/site';

export function Header() {
  return (
    <header className="border-line/70 bg-page/80 sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="-mx-2 flex min-h-11 items-center px-2 text-[15px] font-semibold"
        >
          {site.name}
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-ink flex min-h-11 items-center rounded-full px-3 text-[15px] font-medium transition-colors hover:bg-white sm:px-4"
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
