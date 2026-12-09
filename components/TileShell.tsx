import type { CSSProperties } from 'react';
import type { Tile } from '@/content/site';
import { tintClass } from '@/lib/tint';

const spans = { '1x1': [1, 1], '2x1': [2, 1], '1x2': [1, 2], '2x2': [2, 2] } as const;

/** Places one tile on the grid using its explicit per-breakpoint position. */
export function TileShell({
  tile,
  children,
  className = '',
}: {
  tile: Tile;
  children: React.ReactNode;
  className?: string;
}) {
  const [cs, rs] = spans[tile.size];
  const { lg, md, sm } = tile.place;
  const style = {
    '--cs': cs,
    '--rs': rs,
    '--lg-c': lg.col,
    '--lg-r': lg.row,
    '--md-c': md.col,
    '--md-r': md.row,
    '--sm-r': sm.row,
  } as CSSProperties;

  return (
    <div id={tile.id} className="tile-slot" style={style} data-shown="true">
      <div
        className={`tile-surface ${tile.tint ? tintClass[tile.tint] : ''} ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
