import { site } from '@/content/site';

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1280px] px-4 pb-10 text-center text-sm text-muted sm:px-6">
      © {new Date().getFullYear()} {site.footer}. All rights reserved.
    </footer>
  );
}
