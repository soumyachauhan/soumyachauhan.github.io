import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const contentDir = path.join(process.cwd(), 'content');

export interface PostMeta {
  slug: string;
  title: string;
  /** Shown as written. Use an ISO date (2025-01-31) once real, so posts sort newest first. */
  date: string;
  summary: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectFrontmatter {
  links: ProjectLink[];
}

function readDir(dir: 'projects' | 'writing') {
  const full = path.join(contentDir, dir);
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''));
}

function readFile<T>(dir: 'projects' | 'writing', slug: string) {
  const raw = fs.readFileSync(path.join(contentDir, dir, `${slug}.mdx`), 'utf8');
  const { data, content } = matter(raw);
  return { data: data as T, body: content };
}

export function getProject(slug: string) {
  return readFile<ProjectFrontmatter>('projects', slug);
}

export function getPostSlugs() {
  return readDir('writing');
}

export function getPost(slug: string) {
  const { data, body } = readFile<Omit<PostMeta, 'slug'>>('writing', slug);
  return { meta: { slug, ...data } as PostMeta, body };
}

/** Newest first; posts with placeholder dates keep filename order. */
export function getPosts(): PostMeta[] {
  return getPostSlugs()
    .map((slug) => getPost(slug).meta)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}
