'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { projects, type Tile } from '@/content/site';
import { useFilter } from './FilterProvider';
import { tintClass } from '@/lib/tint';

const spans = { '1x1': [1, 1], '2x1': [2, 1], '1x2': [1, 2], '2x2': [2, 2] } as const;

/**
 * Places one tile on the grid (explicit per-breakpoint position), staggers its reveal on
 * scroll, and adds the hover lift, cursor spotlight and (2x1 only) tilt on mouse pointers.
 */
export function TileShell({
  tile,
  children,
  className = '',
}: {
  tile: Tile;
  children: React.ReactNode;
  className?: string;
}) {
  const { active } = useFilter();
  const categories =
    tile.kind === 'project'
      ? (projects.find((p) => p.slug === tile.slug)?.categories ?? [])
      : null;
  // Only project tiles dim; the layout never changes, so nothing reflows.
  const dimmed = categories !== null && active !== 'all' && !categories.includes(active);

  const slot = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(slot, { once: true, margin: '0px 0px -8% 0px' });
  // Tiles already on screen stay visible (good for LCP); tiles below the fold are armed to fade up.
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (slot.current && slot.current.getBoundingClientRect().top > window.innerHeight)
      setArmed(true);
  }, []);
  const shown = !armed || inView;

  const [cs, rs] = spans[tile.size];
  const { lg, md, sm } = tile.place;
  const vars = {
    '--cs': String(cs),
    '--rs': String(rs),
    '--lg-c': String(lg.col),
    '--lg-r': String(lg.row),
    '--md-c': String(md.col),
    '--md-r': String(md.row),
    '--sm-r': String(sm.row),
  } as CSSProperties;

  const tilt = tile.size === '2x1';
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reduced) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    if (tilt) {
      el.style.setProperty('--ry', `${(x / rect.width - 0.5) * 3}deg`);
      el.style.setProperty('--rx', `${(0.5 - y / rect.height) * 3}deg`);
    }
  };
  const onPointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <motion.div
      ref={slot}
      id={tile.id}
      className="tile-slot"
      style={vars}
      data-shown={shown}
      initial={false}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{
        duration: shown ? 0.6 : 0,
        delay: shown ? (lg.col - 1) * 0.07 : 0,
        ease: [0.2, 0.8, 0.2, 1],
      }}
    >
      <div
        className={`tile-surface ${tile.tint ? tintClass[tile.tint] : ''} ${className}`}
        data-dim={dimmed}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        {children}
      </div>
    </motion.div>
  );
}
