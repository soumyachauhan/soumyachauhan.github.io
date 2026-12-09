import type { Tile } from '@/content/site';
import { projects } from '@/content/site';
import type { PostMeta } from '@/lib/content';
import { HeroTile } from './HeroTile';
import { StatTile } from './StatTile';
import { IconsTile } from './IconsTile';
import { CurrentTile } from './CurrentTile';
import { OpenTile } from './OpenTile';
import { GraphTile } from './GraphTile';
import { ProjectTile } from './ProjectTile';
import { StackTile } from './StackTile';
import { WritingTile } from './WritingTile';
import { ContactTile } from './ContactTile';

/** Picks the content component for a tile definition. */
export function TileContent({ tile, posts }: { tile: Tile; posts: PostMeta[] }) {
  switch (tile.kind) {
    case 'hero':
      return <HeroTile />;
    case 'stat':
      return <StatTile label={tile.label} value={projects.length} />;
    case 'icons':
      return <IconsTile label={tile.label} items={tile.items} />;
    case 'current':
      return <CurrentTile eyebrow={tile.eyebrow} text={tile.text} />;
    case 'open':
      return <OpenTile text={tile.text} />;
    case 'graph':
      return <GraphTile caption={tile.caption} />;
    case 'project':
      return <ProjectTile slug={tile.slug} />;
    case 'stack':
      return <StackTile word={tile.word} label={tile.label} />;
    case 'writing':
      return <WritingTile label={tile.label} posts={posts.slice(0, 2)} />;
    case 'contact':
      return <ContactTile heading={tile.heading} />;
  }
}
