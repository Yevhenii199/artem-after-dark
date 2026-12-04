import { createFileRoute } from '@tanstack/react-router';
import { BlogLayout, RssLink, useBlogLanguage } from '@/components/BlogLayout';
import { PostList } from '@/components/PostList';
import { posts } from '@/lib/posts';

export const Route = createFileRoute('/blog/')({
  head: () => ({ meta: [
    { title: 'Engineering Notes — Artem Shyianov' },
    { name: 'description', content: 'Articles on Swift, SwiftUI, architecture, testing, and reliable iOS releases by Artem Shyianov.' },
    { property: 'og:title', content: 'Engineering Notes — Artem Shyianov' },
    { property: 'og:description', content: 'Practical notes on Apple platforms and resilient software.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ], links: [{ rel: 'alternate', type: 'application/rss+xml', title: 'Artem Shyianov — Engineering Notes', href: '/rss.xml' }] }),
  component: BlogIndex,
});

function BlogIndex() {
  const language = useBlogLanguage();
  return <BlogLayout {...language}><main className="blog-width blog-page"><div className="posts-heading"><h1 className="mono">{language.t.blog.all}</h1><RssLink label={language.t.blog.rss} /></div><PostList posts={posts} t={language.t.blog} lang={language.lang} /></main></BlogLayout>;
}