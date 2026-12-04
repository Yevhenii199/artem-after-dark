import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BlogLayout, useBlogLanguage } from '@/components/BlogLayout';
import { MarkdownArticle } from '@/components/MarkdownArticle';
import { PageError, PostNotFound } from '@/components/BlogBoundaries';
import { posts } from '@/lib/posts';
import { formatPostDate } from '@/lib/post-parser';

export const Route = createFileRoute('/blog/$slug')({
  loader: ({ params }) => {
    const post = posts.find(post => post.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.title} — Artem Shyianov` : 'Article unavailable — Artem Shyianov';
    const description = loaderData?.excerpt ?? 'This engineering article is unavailable.';
    return { meta: [
      { title }, { name: 'description', content: description },
      { property: 'og:title', content: title }, { property: 'og:description', content: description },
      { property: 'og:type', content: 'article' }, { name: 'twitter:card', content: 'summary_large_image' },
      ...(loaderData ? [{ property: 'article:published_time', content: loaderData.date }] : [{ name: 'robots', content: 'noindex' }]),
    ] };
  },
  component: BlogPost,
  errorComponent: PageError,
  notFoundComponent: PostNotFound,
});

function BlogPost() {
  const post = Route.useLoaderData();
  const language = useBlogLanguage();
  return <BlogLayout {...language}><main className="blog-width blog-page">
    <Button asChild variant="ghost" className="post-back"><Link to="/blog"><ArrowLeft />{language.t.blog.back}</Link></Button>
    <article><header className="article-header"><h1 className="mono">{post.title}</h1><p className="post-date mono">{language.t.blog.published} <time dateTime={post.date}>{formatPostDate(post.date, language.lang)}</time></p><ul className="article-tags mono">{post.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></header><MarkdownArticle content={post.content} t={language.t.blog} /></article>
  </main></BlogLayout>;
}