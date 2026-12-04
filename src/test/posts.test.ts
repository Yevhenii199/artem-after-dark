import { describe, expect, it } from 'vitest';
import { collectPosts, createRss, formatPostDate, parsePost } from '@/lib/post-parser';
import { posts } from '@/lib/posts';

const makePost = (slug: string, date: string, published: string) => `---\ntitle: "Swift & testing"\nslug: ${slug}\ndate: ${date}\nexcerpt: 'A <small> example'\ntags: [Swift, "Tests, tools"]\npublished: ${published}\n---\n## Example\n\nBody`;

describe('Markdown publication rules', () => {
  it('extracts all six fields and preserves Markdown content', () => {
    expect(parsePost(makePost('example', '2026-12-04', 'true'))).toEqual({ title: 'Swift & testing', slug: 'example', date: '2026-12-04', excerpt: 'A <small> example', tags: ['Swift', 'Tests, tools'], published: true, content: '## Example\n\nBody' });
  });
  it('only publishes literal published: true, not false, missing or quoted booleans', () => {
    const files = Object.fromEntries(['true', 'false', '"true"', ''].map((value, i) => [`${i}.md`, makePost(`post-${i}`, '2026-12-04', value)]));
    expect(collectPosts(files).map(post => post.slug)).toEqual(['post-0']);
  });
  it('sorts published posts by descending date', () => {
    expect(collectPosts({ 'old.md': makePost('old', '2026-12-01', 'true'), 'new.md': makePost('new', '2026-12-04', 'true') }).map(post => post.slug)).toEqual(['new', 'old']);
  });
  it('supports block-list tags and CRLF files without Buffer', () => {
    const raw = makePost('example', '2026-12-04', 'true').replace('tags: [Swift, "Tests, tools"]', 'tags:\n  - Swift\n  - Testing').replaceAll('\n', '\r\n');
    expect(parsePost(raw).tags).toEqual(['Swift', 'Testing']);
  });
  it('rejects invalid dates and duplicate public slugs', () => {
    expect(() => parsePost(makePost('example', '2026-02-30', 'true'))).toThrow('date');
    expect(() => collectPosts({ a: makePost('same', '2026-12-01', 'true'), b: makePost('same', '2026-12-04', 'true') })).toThrow('Duplicate');
  });
  it('formats dates as DD MMM YYYY independent of local timezone', () => {
    expect(formatPostDate('2026-12-04')).toBe('04 Dec 2026');
  });
  it('includes only published posts and escapes XML in the RSS feed', () => {
    const xml = createRss([parsePost(makePost('public', '2026-12-04', 'true')), parsePost(makePost('draft', '2026-12-04', 'false'))], 'https://artem-after-dark.lovable.app');
    expect(xml).toContain('https://artem-after-dark.lovable.app/blog/public');
    expect(xml).not.toContain('/blog/draft');
    expect(xml).toContain('Swift &amp; testing');
    expect(xml).toContain('A &lt;small&gt; example');
  });
  it('loads the two demonstration files through the raw Markdown glob', () => {
    expect(posts.map(post => post.slug)).toEqual(['swiftui-migration', 'reliable-ios-releases']);
  });
});