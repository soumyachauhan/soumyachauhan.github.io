/** True for values still written as [LIKE THIS] in content/site.ts or MDX frontmatter. */
export const isPlaceholder = (value: string) => /^\[.*\]$/.test(value.trim());

/** Prefix for files in /public when the site is served from a sub-path. */
export const withBase = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
