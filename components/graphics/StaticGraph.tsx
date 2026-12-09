import Link from 'next/link';
import { graphEdges, graphItems } from '@/lib/graph';
import { tintVar } from '@/lib/tint';

const CX = 200;
const CY = 128;

const positions = new Map<string, [number, number]>(
  graphItems.map((item, i) => {
    if (item.isCenter) return [item.id, [CX, CY]];
    const angle = -Math.PI / 2 + ((i - 1) / (graphItems.length - 1)) * Math.PI * 2;
    return [item.id, [CX + Math.cos(angle) * 150, CY + Math.sin(angle) * 86]];
  }),
);

/** Lightweight 2D version of the hero graph: loading state, no-WebGL, small screens, reduced motion. */
export function StaticGraph() {
  return (
    <svg
      viewBox="0 0 400 260"
      className="size-full"
      role="group"
      aria-label="Skills and projects connected around Soumya Chauhan"
    >
      {graphEdges.map(([a, b]) => {
        const [x1, y1] = positions.get(a)!;
        const [x2, y2] = positions.get(b)!;
        return (
          <line
            key={`${a}-${b}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="var(--color-ink)"
            strokeOpacity="0.14"
            strokeWidth="1.5"
          />
        );
      })}
      {graphItems.map((item) => {
        const [x, y] = positions.get(item.id)!;
        const colour = item.isCenter
          ? 'var(--color-brand-from)'
          : item.tint
            ? `var(${tintVar[item.tint]})`
            : 'var(--color-ink)';
        const node = (
          <g className="g-node">
            <circle
              cx={x}
              cy={y}
              r={item.isCenter ? 24 : 13}
              fill={item.isCenter || item.tint ? colour : '#fff'}
              stroke={colour}
              strokeWidth="3"
            />
            <text
              x={x}
              y={item.isCenter ? y + 5 : y + 32}
              textAnchor="middle"
              fontSize={item.isCenter ? 15 : 12.5}
              fontWeight="700"
              fill={item.isCenter ? '#fff' : 'var(--color-ink)'}
            >
              {item.label}
            </text>
          </g>
        );
        return item.project ? (
          <Link
            key={item.id}
            href={`/projects/${item.project}/`}
            aria-label={`Open ${item.label}`}
          >
            {node}
          </Link>
        ) : (
          <g key={item.id}>{node}</g>
        );
      })}
    </svg>
  );
}
