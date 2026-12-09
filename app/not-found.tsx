import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="rounded-tile bg-tile mx-auto mt-6 grid max-w-[860px] place-items-center px-6 py-24 text-center">
      <p className="text-brand text-[104px] leading-none font-bold tracking-tight">404</p>
      <h1 className="mt-4 text-[28px] font-bold tracking-tight">
        This page doesn’t exist.
      </h1>
      <Link
        href="/"
        className="bg-brand mt-8 inline-flex min-h-11 items-center rounded-full px-6 font-semibold text-white"
      >
        Back home
      </Link>
    </div>
  );
}
