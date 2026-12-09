import type { Metadata } from 'next';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getPost, getPostSlugs } from '@/lib/content';

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { meta } = getPost(slug);
  return {
    title: meta.title,
    description: meta.summary,
    alternates: { canonical: `/writing/${slug}/` },
    openGraph: {
      type: 'article',
      title: meta.title,
      description: meta.summary,
      url: `/writing/${slug}/`,
    },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const { meta, body } = getPost(slug);

  return (
    <div className="mx-auto max-w-[760px]">
      <Link
        href="/writing/"
        className="-ml-2 inline-flex min-h-11 items-center px-2 text-[15px] font-semibold"
      >
        ← All writing
      </Link>
      <article className="prose-case rounded-tile bg-tile mt-2 p-8 sm:p-12">
        <p className="tile-eyebrow">{meta.date}</p>
        <h1 className="mt-3 mb-6 text-[34px] leading-[1.1] font-bold tracking-tight sm:text-[44px]">
          {meta.title}
        </h1>
        <MDXRemote source={body} />
      </article>
    </div>
  );
}
