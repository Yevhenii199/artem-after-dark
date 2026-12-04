export interface Post {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  tags: string[];
  published: boolean;
  content: string;
}

function unquote(value: string): string {
  const text = value.trim();
  if (text.startsWith('"') && text.endsWith('"')) {
    return JSON.parse(text) as string;
  }
  if (text.startsWith("'") && text.endsWith("'")) {
    return text.slice(1, -1).replace(/''/g, "'");
  }
  return text;
}

/** Small frontmatter subset: scalar fields, inline/block tag lists, | and > text. */
export function parsePost(raw: string, source = 'Markdown post'): Post {
  const normalized = raw.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const match = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(normalized);
  if (!match?.[1]) throw new Error(`${source}: missing frontmatter`);
  const fields: Record<string, string> = {};
  const tags: string[] = [];
  let active = '';
  let multiline = '';
  for (const line of match[1].split('\n')) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    if (active === 'tags' && /^\s+-\s+/.test(line)) {
      tags.push(unquote(line.replace(/^\s+-\s+/, '')));
      continue;
    }
    if (multiline && /^\s+/.test(line)) {
      fields[active] = `${fields[active] ?? ''}${fields[active] ? multiline === '>' ? ' ' : '\n' : ''}${line.trim()}`;
      continue;
    }
    const field = /^([a-zA-Z]+):\s*(.*)$/.exec(line);
    if (!field?.[1] || field[2] === undefined) throw new Error(`${source}: unsupported frontmatter line: ${line}`);
    active = field[1];
    const value = field[2].trim();
    multiline = value === '|' || value === '>' ? value : '';
    fields[active] = multiline ? '' : unquote(value);
    if (active === 'tags' && value) {
      if (!value.startsWith('[') || !value.endsWith(']')) throw new Error(`${source}: tags must be a list`);
      const items = [...value.slice(1, -1).matchAll(/\s*("(?:\\.|[^"\\])*"|'(?:''|[^'])*'|[^,\s][^,]*)\s*(?:,|$)/g)];
      tags.push(...items.map(item => unquote(item[1] ?? '')).filter(Boolean));
    }
  }
  const title = fields['title'] ?? '';
  const slug = fields['slug'] ?? '';
  const date = fields['date'] ?? '';
  const excerpt = fields['excerpt'] ?? '';
  if (!title || !excerpt || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`${source}: title, excerpt and a URL-safe slug are required`);
  const timestamp = Date.parse(`${date}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== date) {
    throw new Error(`${source}: date must be a valid YYYY-MM-DD date`);
  }
  return { title, slug, date, excerpt, tags, published: fields['published'] === 'true' && /^published:\s*true\s*$/m.test(match[1]), content: normalized.slice(match[0].length).trim() };
}

export function collectPosts(files: Record<string, string>): Post[] {
  const posts = Object.entries(files).map(([name, raw]) => parsePost(raw, name)).filter(post => post.published);
  const slugs = new Set<string>();
  for (const post of posts) {
    if (slugs.has(post.slug)) throw new Error(`Duplicate published post slug: ${post.slug}`);
    slugs.add(post.slug);
  }
  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function formatPostDate(date: string, lang: 'en' | 'uk' = 'en'): string {
  const value = new Date(`${date}T00:00:00Z`);
  const month = new Intl.DateTimeFormat(lang === 'uk' ? 'uk-UA' : 'en-GB', { month: 'short', timeZone: 'UTC' }).format(value);
  return `${String(value.getUTCDate()).padStart(2, '0')} ${month} ${value.getUTCFullYear()}`;
}

function escapeXml(value: string): string {
  return value.replace(/[<>&"']/g, char => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[char] ?? char);
}

export function createRss(posts: Post[], origin: string): string {
  const base = origin.replace(/\/$/, '');
  const items = posts.filter(post => post.published).map(post => {
    const url = `${base}/blog/${encodeURIComponent(post.slug)}`;
    return `<item><title>${escapeXml(post.title)}</title><link>${escapeXml(url)}</link><guid isPermaLink="true">${escapeXml(url)}</guid><pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate><description>${escapeXml(post.excerpt)}</description>${post.tags.map(tag => `<category>${escapeXml(tag)}</category>`).join('')}</item>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Artem Shyianov — Engineering Notes</title><link>${escapeXml(base)}/blog</link><description>Notes on Swift, Apple platforms, and resilient software.</description><language>en</language><atom:link href="${escapeXml(base)}/rss.xml" rel="self" type="application/rss+xml"/>\n${items}\n</channel></rss>\n`;
}