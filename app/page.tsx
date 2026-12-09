import { site, tiles } from '@/content/site';
import { getPosts } from '@/lib/content';
import { FilterProvider } from '@/components/FilterProvider';
import { FilterBar } from '@/components/FilterBar';
import { TileShell } from '@/components/TileShell';
import { TileContent } from '@/components/tiles';

export default function Home() {
  const posts = getPosts();

  return (
    <>
      <FilterProvider>
        <FilterBar />
        <div className="bento">
          {tiles.map((tile) => (
            <TileShell
              key={tile.id}
              tile={tile}
              className={tile.kind === 'contact' ? 'tile-brand' : ''}
            >
              <TileContent tile={tile} posts={posts} />
            </TileShell>
          ))}
        </div>
      </FilterProvider>
      <section id="about" className="mx-auto mt-20 max-w-[680px] text-center">
        <h2 className="text-[28px] leading-tight font-bold tracking-tight">About</h2>
        <div className="text-muted mt-4 space-y-3 text-[17px] leading-7">
          {site.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
    </>
  );
}
