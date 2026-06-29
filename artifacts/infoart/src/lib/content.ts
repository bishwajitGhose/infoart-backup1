function parseFrontmatter(raw: string): { data: Record<string, string>; content: string } {
  if (!raw.startsWith('---')) return { data: {}, content: raw };
  const end = raw.indexOf('\n---', 3);
  if (end === -1) return { data: {}, content: raw };
  const yaml = raw.slice(raw.indexOf('\n') + 1, end).trim();
  const content = raw.slice(end + 4).trim();
  const data: Record<string, string> = {};
  for (const line of yaml.split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const val = line.slice(colonIdx + 1).trim();
    if (key) data[key] = val;
  }
  return { data, content };
}

const tutorialModules = import.meta.glob<string>(
  '../content/tutorials/**/*.md',
  { query: '?raw', import: 'default', eager: true }
);

const blogModules = import.meta.glob<string>(
  '../content/blog/*.md',
  { query: '?raw', import: 'default', eager: true }
);

export interface Article {
  slug: string;
  lang?: string;
  title: string;
  level?: string;
  duration?: string;
  date?: string;
  readTime?: string;
  category?: string;
  excerpt?: string;
  content: string;
}

export function getTutorial(lang: string, slug: string): Article | null {
  const key = Object.keys(tutorialModules).find((k) => {
    const parts = k.split('/');
    return (
      parts[parts.length - 1] === `${slug}.md` &&
      parts[parts.length - 2] === lang
    );
  });
  if (!key) return null;
  const raw = tutorialModules[key];
  const { data, content } = parseFrontmatter(raw);
  return {
    slug,
    lang,
    title: data.title ?? slug,
    level: data.level,
    duration: data.duration,
    content,
  };
}

export function getBlogPost(slug: string): Article | null {
  const key = Object.keys(blogModules).find((k) => k.endsWith(`/${slug}.md`));
  if (!key) return null;
  const raw = blogModules[key];
  const { data, content } = parseFrontmatter(raw);
  return {
    slug,
    title: data.title ?? slug,
    date: data.date,
    readTime: data.readTime,
    category: data.category,
    excerpt: data.excerpt,
    content,
  };
}
