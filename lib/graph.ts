import { graph, projects } from '@/content/site';
import type { Tint } from '@/content/site';

export interface GraphItem {
  id: string;
  label: string;
  project?: string;
  tint?: Tint;
  isCenter: boolean;
}

export const graphItems: GraphItem[] = [
  { ...graph.center, isCenter: true },
  ...graph.nodes.map((node) => ({
    ...node,
    isCenter: false,
    tint: projects.find((p) => p.slug === ('project' in node ? node.project : undefined))
      ?.tint,
  })),
];

/** Every node links to the centre, plus the extra edges from content/site.ts. */
export const graphEdges: [string, string][] = [
  ...graph.nodes.map((n): [string, string] => [graph.center.id, n.id]),
  ...graph.edges,
];
