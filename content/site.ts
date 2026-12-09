/**
 * Everything you are likely to edit lives in this file.
 * Anything written like [THIS] is a placeholder: replace it with real content.
 * Case-study and blog copy lives in content/projects/*.mdx and content/writing/*.mdx.
 */

// ---------------------------------------------------------------- types

export type TileSize = '1x1' | '2x1' | '1x2' | '2x2';
export type Tint = 'blue' | 'mint' | 'peach' | 'lilac' | 'rose' | 'butter';
export type Category = 'fintech' | 'ml' | 'genai' | 'web';
export type ProjectGraphic =
  'sparkline' | 'bars' | 'nodes' | 'chat' | 'browser' | 'pipeline';

/** Explicit grid position (1-based) per breakpoint: 4 cols >=1100px, 2 cols >=640px, 1 col below. */
export interface Placement {
  lg: { col: number; row: number };
  md: { col: number; row: number };
  sm: { row: number };
}

interface TileBase {
  id: string;
  size: TileSize;
  place: Placement;
  /** Background tint. Leave out for a white tile. */
  tint?: Tint;
}

export type Tile = TileBase &
  (
    | { kind: 'hero' }
    | { kind: 'stat'; label: string }
    | {
        kind: 'icons';
        label: string;
        items: { icon: 'web' | 'data' | 'ai'; name: string }[];
      }
    | { kind: 'current'; eyebrow: string; text: string }
    | { kind: 'open'; text: string }
    | { kind: 'graph'; caption: string }
    | { kind: 'project'; slug: string }
    | { kind: 'stack'; word: string; label: string }
    | { kind: 'writing'; label: string }
    | { kind: 'contact'; heading: string }
  );

export interface Project {
  slug: string; // must match content/projects/<slug>.mdx
  title: string;
  /** Shorter title used on the home-page tile. Falls back to `title`. */
  tileTitle?: string;
  summary: string;
  tags: string[];
  /** Category used by the home-page filter. */
  categories: Category[];
  tint: Tint;
  graphic: ProjectGraphic;
  /** Small pill or caption shown on the tile. */
  badge?: string;
}

export interface GraphNode {
  id: string;
  label: string;
  /** Project slug to open on click. Leave out for skill nodes. */
  project?: string;
}

// ---------------------------------------------------------------- identity

export const site = {
  name: 'Soumya Chauhan',
  url: 'https://soumyachauhan.github.io',
  tagline: 'Full-stack engineer and data science student in Mumbai.',
  description:
    'Portfolio of Soumya Chauhan: full-stack software engineer and final-year Data Science and Business Analytics student in Mumbai, working across web, data and AI.',
  about: [
    'I am a final-year Data Science and Business Analytics student and a full-stack software engineer based in Mumbai.',
    'At Brani, a freelance firm, I help build and maintain a major Indian brokerage platform across backend and frontend, own an inventory management system as its sole developer, and have set up Strapi headless CMS backends for client platforms.',
    'Alongside that I work on data, machine learning and research: payment analytics on India’s UPI data, graph neural networks for fraud detection, and a loan-default model that reached a 95–96% ROC-AUC.',
  ],

  portrait: '', // e.g. '/portrait.jpg' (put the file in /public). Empty shows a placeholder.
  links: {
    github: 'https://github.com/soumyachauhan',
    linkedin: '[LINKEDIN URL]',
    email: 'soumyachauhan05@gmail.com',
  },
  footer: 'Soumya Chauhan',
} as const;

// ---------------------------------------------------------------- projects

export const projects: Project[] = [
  {
    slug: 'nse-sector-rotation-tracker',
    title: 'NSE Sector Rotation Tracker',
    summary:
      'Shows which parts of the Indian stock market are gaining or losing momentum, using daily exchange data.',
    tags: ['fintech', 'data'],
    categories: ['fintech'],
    tint: 'blue',
    graphic: 'sparkline',
    badge: '[KEY RESULT]',
  },
  {
    slug: 'npci-payments-insights',
    title: 'NPCI Payments Insights',
    summary:
      "An interactive page that turns India's payment statistics into something anyone can explore.",
    tags: ['fintech', 'data'],
    categories: ['fintech'],
    tint: 'mint',
    graphic: 'bars',
    badge: 'Interactive data story',
  },
  {
    slug: 'fraud-ring-detection-gnn',
    title: 'Fraud Ring Detection with GNNs',
    tileTitle: 'Fraud rings as graphs',
    summary:
      'Research on spotting groups of accounts that work together to commit fraud in fast digital payment networks.',
    tags: ['ml', 'research'],
    categories: ['ml'],
    tint: 'rose',
    graphic: 'nodes',
  },
  {
    slug: 'enterprise-ai-assistant',
    title: 'Enterprise AI Assistant',
    summary:
      'A question-answering assistant that reads company documents and cites its sources.',
    tags: ['genai'],
    categories: ['genai'],
    tint: 'lilac',
    graphic: 'chat',
  },
  {
    slug: 'sahi-brokerage-platform',
    title: 'Sahi Brokerage Platform',
    summary: 'Content, accessibility and performance work on a live brokerage website.',
    tags: ['web', 'fintech'],
    categories: ['web', 'fintech'],
    tint: 'peach',
    graphic: 'browser',
  },
  {
    slug: 'mlops-capstone',
    title: 'MLOps Capstone',
    summary:
      'A model served as an API, packaged in containers and deployed automatically.',
    tags: ['ml', 'devops'],
    categories: ['ml'],
    tint: 'butter',
    graphic: 'pipeline',
  },
];

export const filters: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fintech', label: 'Fintech' },
  { id: 'ml', label: 'ML' },
  { id: 'genai', label: 'GenAI' },
  { id: 'web', label: 'Web' },
];

// ---------------------------------------------------------------- hero graph

export const graph = {
  center: { id: 'sc', label: 'SC' },
  nodes: [
    { id: 'nextjs', label: 'Next.js' },
    { id: 'typescript', label: 'TypeScript' },
    { id: 'nse', label: 'NSE tracker', project: 'nse-sector-rotation-tracker' },
    { id: 'npci', label: 'NPCI insights', project: 'npci-payments-insights' },
    { id: 'gnn', label: 'GNN fraud', project: 'fraud-ring-detection-gnn' },
    { id: 'rag', label: 'RAG agents', project: 'enterprise-ai-assistant' },
    { id: 'aws', label: 'AWS / Strapi' },
  ] satisfies GraphNode[],
  /** Edges between non-centre nodes. Every node is already linked to the centre. */
  edges: [
    ['nextjs', 'typescript'],
    ['typescript', 'npci'],
    ['nse', 'npci'],
    ['npci', 'gnn'],
    ['gnn', 'rag'],
    ['rag', 'aws'],
    ['aws', 'nextjs'],
  ] as [string, string][],
};

// ---------------------------------------------------------------- tiles

export const tiles: Tile[] = [
  {
    id: 'hero',
    kind: 'hero',
    size: '2x1',
    place: { lg: { col: 1, row: 1 }, md: { col: 1, row: 1 }, sm: { row: 1 } },
  },
  {
    id: 'stat',
    kind: 'stat',
    size: '1x1',
    tint: 'butter',
    label: 'Featured projects',
    place: { lg: { col: 3, row: 1 }, md: { col: 1, row: 2 }, sm: { row: 2 } },
  },
  {
    id: 'icons',
    kind: 'icons',
    size: '1x1',
    label: 'Web · Data · AI',
    items: [
      { icon: 'web', name: 'Web' },
      { icon: 'data', name: 'Data' },
      { icon: 'ai', name: 'AI' },
    ],
    place: { lg: { col: 4, row: 1 }, md: { col: 2, row: 2 }, sm: { row: 3 } },
  },
  {
    id: 'graph',
    kind: 'graph',
    size: '2x2',
    caption: 'Everything connects.',
    place: { lg: { col: 2, row: 2 }, md: { col: 1, row: 3 }, sm: { row: 4 } },
  },
  {
    id: 'current',
    kind: 'current',
    size: '1x1',
    tint: 'mint',
    eyebrow: 'Currently building',
    text: 'Inventory Management System',
    place: { lg: { col: 1, row: 2 }, md: { col: 1, row: 5 }, sm: { row: 6 } },
  },
  {
    id: 'open',
    kind: 'open',
    size: '1x1',
    text: 'Open to full-time & freelance',
    place: { lg: { col: 1, row: 3 }, md: { col: 2, row: 5 }, sm: { row: 7 } },
  },
  {
    id: 'nse',
    kind: 'project',
    size: '1x1',
    tint: 'blue',
    slug: 'nse-sector-rotation-tracker',
    place: { lg: { col: 4, row: 2 }, md: { col: 2, row: 6 }, sm: { row: 8 } },
  },
  {
    id: 'npci',
    kind: 'project',
    size: '1x1',
    slug: 'npci-payments-insights',
    place: { lg: { col: 4, row: 3 }, md: { col: 1, row: 6 }, sm: { row: 9 } },
  },
  {
    id: 'fraud',
    kind: 'project',
    size: '1x1',
    tint: 'rose',
    slug: 'fraud-ring-detection-gnn',
    place: { lg: { col: 1, row: 4 }, md: { col: 1, row: 7 }, sm: { row: 10 } },
  },
  {
    id: 'ai',
    kind: 'project',
    size: '1x1',
    slug: 'enterprise-ai-assistant',
    place: { lg: { col: 2, row: 4 }, md: { col: 2, row: 7 }, sm: { row: 11 } },
  },
  {
    id: 'sahi',
    kind: 'project',
    size: '1x1',
    tint: 'peach',
    slug: 'sahi-brokerage-platform',
    place: { lg: { col: 3, row: 4 }, md: { col: 2, row: 8 }, sm: { row: 12 } },
  },
  {
    id: 'mlops',
    kind: 'project',
    size: '1x1',
    slug: 'mlops-capstone',
    place: { lg: { col: 4, row: 4 }, md: { col: 1, row: 8 }, sm: { row: 13 } },
  },
  {
    id: 'nextjs',
    kind: 'stack',
    size: '1x1',
    word: 'Next.js',
    label: 'Web',
    place: { lg: { col: 1, row: 5 }, md: { col: 2, row: 9 }, sm: { row: 14 } },
  },
  {
    id: 'typescript',
    kind: 'stack',
    size: '1x1',
    tint: 'lilac',
    word: 'TypeScript',
    label: 'Language',
    place: { lg: { col: 2, row: 5 }, md: { col: 1, row: 9 }, sm: { row: 15 } },
  },
  {
    id: 'python',
    kind: 'stack',
    size: '1x1',
    word: 'Python',
    label: 'Data & ML',
    place: { lg: { col: 3, row: 5 }, md: { col: 1, row: 10 }, sm: { row: 16 } },
  },
  {
    id: 'aws',
    kind: 'stack',
    size: '1x1',
    word: 'AWS',
    label: 'Cloud',
    place: { lg: { col: 4, row: 5 }, md: { col: 2, row: 10 }, sm: { row: 17 } },
  },
  {
    id: 'writing',
    kind: 'writing',
    size: '2x1',
    label: 'Writing',
    place: { lg: { col: 1, row: 6 }, md: { col: 1, row: 11 }, sm: { row: 18 } },
  },
  {
    id: 'contact',
    kind: 'contact',
    size: '2x1',
    heading: "Let's talk.",
    place: { lg: { col: 3, row: 6 }, md: { col: 1, row: 12 }, sm: { row: 19 } },
  },
];

export const nav = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];
