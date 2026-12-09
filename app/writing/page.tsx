import type { Metadata } from 'next';
import Link from 'next/link';
import { getPosts } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Notes and articles by Soumya Chauhan.',
  alternates: { canonical: '/writing/' },
};

export default function WritingIndex() {
  const posts = getPosts();
  return (
    <div className="mx-auto max-w-[860px]">
      <h1 className="text-[40px] leading-tight font-bold tracking-tight">Writing</h1>
      <ul className="mt-8 grid gap-4">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/writing/${post.slug}/`}
              className="rounded-tile bg-tile hover:shadow-lift block p-7 transition-transform hover:-translate-y-1"
            >
              <p className="tile-eyebrow">{post.date}</p>
              <h2 className="mt-2 text-[22px] leading-tight font-bold">{post.title}</h2>
              <p className="text-muted mt-2">{post.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
