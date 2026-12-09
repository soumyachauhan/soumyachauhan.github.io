import type { ProjectGraphic as Kind } from '@/content/site';

/** Decorative per-project illustrations. Colours come from the surrounding tint scope. */
const accent = 'var(--tint-strong)';
const ink = 'var(--color-ink)';
const soft = 'var(--tint-soft)';

function Svg({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 260 84"
      role="presentation"
      aria-hidden="true"
      className="size-full overflow-visible"
      preserveAspectRatio="xMidYMid meet"
    >
      {children}
    </svg>
  );
}

function Sparkline() {
  const line =
    'M4 62 C24 58 30 40 50 44 S80 66 100 50 S132 22 152 30 S186 52 204 34 S236 10 256 14';
  return (
    <Svg>
      <defs>
        <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={accent} stopOpacity="0.28" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L256 84 L4 84 Z`} fill="url(#spark-fill)" className="fade-in" />
      <path
        d={line}
        pathLength="1"
        fill="none"
        stroke={accent}
        strokeWidth="3"
        strokeLinecap="round"
        className="draw"
      />
      <circle cx="256" cy="14" r="5" fill={accent} className="fade-in" />
    </Svg>
  );
}

function Bars() {
  const heights = [26, 38, 30, 52, 44, 64, 50, 72, 58];
  return (
    <Svg>
      {heights.map((h, i) => (
        <rect
          key={i}
          x={8 + i * 28}
          y={80 - h}
          width="18"
          height={h}
          rx="6"
          fill={accent}
          opacity={i === 7 ? 1 : 0.35}
          className="grow"
          style={{ animationDelay: `${i * 70}ms` }}
        />
      ))}
    </Svg>
  );
}

function Nodes() {
  const pts: [number, number][] = [
    [30, 52],
    [62, 20],
    [96, 58],
    [132, 24],
    [166, 60],
    [200, 22],
    [232, 50],
    [114, 8],
    [148, 74],
  ];
  const ring = [1, 3, 5];
  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [4, 6],
    [3, 7],
    [4, 8],
    [1, 3],
    [3, 5],
  ];
  return (
    <Svg>
      {edges.map(([a, b], i) => {
        const hot = ring.includes(a) && ring.includes(b);
        return (
          <line
            key={i}
            x1={pts[a][0]}
            y1={pts[a][1]}
            x2={pts[b][0]}
            y2={pts[b][1]}
            stroke={hot ? accent : ink}
            strokeOpacity={hot ? 1 : 0.18}
            strokeWidth={hot ? 3 : 1.5}
            strokeLinecap="round"
            pathLength="1"
            className="draw"
          />
        );
      })}
      {pts.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={ring.includes(i) ? 8 : 6}
          fill={ring.includes(i) ? accent : '#fff'}
          stroke={ring.includes(i) ? accent : ink}
          strokeOpacity={ring.includes(i) ? 1 : 0.3}
          strokeWidth="2"
          className="fade-in"
        />
      ))}
    </Svg>
  );
}

function Chat() {
  return (
    <Svg>
      <rect
        x="8"
        y="6"
        width="130"
        height="26"
        rx="13"
        fill={ink}
        opacity="0.08"
        className="fade-in"
      />
      <rect x="22" y="15" width="70" height="8" rx="4" fill={ink} opacity="0.25" />
      <rect
        x="92"
        y="40"
        width="160"
        height="38"
        rx="16"
        fill={accent}
        className="fade-in"
        style={{ animationDelay: '200ms' }}
      />
      <rect x="106" y="50" width="100" height="7" rx="3.5" fill="#fff" opacity="0.9" />
      <rect x="106" y="63" width="64" height="7" rx="3.5" fill="#fff" opacity="0.6" />
      <rect x="214" y="48" width="24" height="16" rx="8" fill="#fff" />
      <text x="226" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fill={ink}>
        [1]
      </text>
    </Svg>
  );
}

function Browser() {
  return (
    <Svg>
      <g className="fade-in">
        <rect
          x="30"
          y="4"
          width="200"
          height="76"
          rx="12"
          fill="#fff"
          stroke={ink}
          strokeOpacity="0.12"
          strokeWidth="1.5"
        />
        <path
          d="M30 16a12 12 0 0 1 12-12h176a12 12 0 0 1 12 12v8H30z"
          fill={ink}
          opacity="0.06"
        />
        <circle cx="44" cy="14" r="3" fill="#e0245e" />
        <circle cx="55" cy="14" r="3" fill="#a87900" />
        <circle cx="66" cy="14" r="3" fill="#1f9d5c" />
        <rect x="84" y="9" width="130" height="10" rx="5" fill="#fff" />
        <rect x="44" y="34" width="70" height="8" rx="4" fill={accent} />
        <rect x="44" y="48" width="130" height="6" rx="3" fill={ink} opacity="0.14" />
        <rect x="44" y="60" width="100" height="6" rx="3" fill={ink} opacity="0.14" />
        <rect x="170" y="32" width="46" height="34" rx="8" fill={soft} />
      </g>
    </Svg>
  );
}

function Pipeline() {
  const steps = ['API', 'CI', 'AWS'];
  return (
    <Svg>
      {steps.map((label, i) => (
        <g key={label} className="fade-in" style={{ animationDelay: `${i * 160}ms` }}>
          <rect
            x={6 + i * 90}
            y="22"
            width="68"
            height="40"
            rx="14"
            fill={i === 2 ? soft : '#fff'}
            stroke={accent}
            strokeWidth="2"
          />
          <text
            x={40 + i * 90}
            y="47"
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill={ink}
          >
            {label}
          </text>
          {i < 2 && (
            <path
              d={`M${78 + i * 90} 42h12m-5-5l5 5l-5 5`}
              fill="none"
              stroke={ink}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </g>
      ))}
    </Svg>
  );
}

const graphics: Record<Kind, () => React.ReactNode> = {
  sparkline: Sparkline,
  bars: Bars,
  nodes: Nodes,
  chat: Chat,
  browser: Browser,
  pipeline: Pipeline,
};

export function ProjectGraphic({ kind }: { kind: Kind }) {
  const Graphic = graphics[kind];
  return <Graphic />;
}
