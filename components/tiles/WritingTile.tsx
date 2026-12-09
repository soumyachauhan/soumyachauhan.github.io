import Link from 'next/link';
import type { PostMeta } from '@/lib/content';

export function WritingTile({ label, posts }: { label: string; posts: PostMeta[] }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <h2 className="tile-eyebrow">{label}</h2>
        <Link
          href="/writing/"
          className="-my-2 flex min-h-11 items-center text-sm font-semibold"
        >
          All posts →
        </Link>
      </div>
      <ul className="mt-1 flex flex-1 flex-col justify-center gap-1">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/writing/${post.slug}/`}
              className="hover:bg-page -mx-3 flex min-h-12 items-center justify-between gap-4 rounded-2xl px-3 transition-colors"
            >
              <span className="tile-label truncate">{post.title}</span>
              <span className="tile-body shrink-0">{post.date}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
