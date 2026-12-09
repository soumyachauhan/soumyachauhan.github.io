'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { useInView, useReducedMotion } from 'motion/react';
import { StaticGraph } from './StaticGraph';

const HeroGraph3D = dynamic(() => import('./HeroGraph3D'), { ssr: false });

type NavigatorHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

/** Tablet-and-up, reasonably capable device, WebGL present. */
function canRun3D() {
  const nav = navigator as NavigatorHints;
  return (
    window.matchMedia('(min-width: 768px)').matches &&
    (nav.hardwareConcurrency ?? 8) >= 4 &&
    (nav.deviceMemory ?? 8) >= 4 &&
    !nav.connection?.saveData &&
    hasWebGL()
  );
}

/** Static SVG first; swaps to the 3D scene once it is allowed, idle and loaded. */
export function HeroGraph() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box);
  const [eligible, setEligible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const query = window.matchMedia('(min-width: 768px)');
    let idle: number | undefined;
    const evaluate = () => {
      if (!canRun3D()) return setEligible(false);
      idle = window.setTimeout(() => setEligible(true), 600);
    };
    evaluate();
    query.addEventListener('change', evaluate);
    return () => {
      window.clearTimeout(idle);
      query.removeEventListener('change', evaluate);
    };
  }, [reduced]);

  const show3D = eligible && !reduced;

  return (
    <div ref={box} className="absolute inset-x-0 top-0 bottom-0">
      <div
        className={`absolute inset-x-4 top-4 bottom-16 transition-opacity duration-500 ${show3D && ready ? 'opacity-0' : 'opacity-100'}`}
      >
        <StaticGraph />
      </div>
      {show3D && (
        <div className="absolute inset-0">
          <HeroGraph3D
            active={inView}
            onOpen={(slug) => router.push(`/projects/${slug}/`)}
            onReady={() => setReady(true)}
          />
        </div>
      )}
    </div>
  );
}
