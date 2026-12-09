import type { Tint } from '@/content/site';

/** Literal class names so Tailwind can see them. */
export const tintClass: Record<Tint, string> = {
  blue: 'tint-blue',
  mint: 'tint-mint',
  peach: 'tint-peach',
  lilac: 'tint-lilac',
  rose: 'tint-rose',
  butter: 'tint-butter',
};

/** CSS custom property holding each tint's strong colour (for SVG and three.js). */
export const tintVar: Record<Tint, string> = {
  blue: '--color-blue-strong',
  mint: '--color-mint-strong',
  peach: '--color-peach-strong',
  lilac: '--color-lilac-strong',
  rose: '--color-rose-strong',
  butter: '--color-butter-strong',
};
