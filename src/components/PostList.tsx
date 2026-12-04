import { Link } from '@tanstack/react-router';
import type { Dictionary, Lang } from '@/lib/i18n';
import { formatPostDate, type Post } from '@/lib/post-parser';

export function PostList({ posts, t, lang }: { posts: Post[]; t: Dictionary['blog']; lang: Lang }) {
  if (!posts.length) return <p className="text-muted-foreground py-8">{t.empty}</p>;
  return <div className="post-list">{posts.map(post => <article className="post-list-item" key={post.slug}>
    <h3 className="mono"><Link to="/blog/$slug" params={{ slug: post.slug }}>{post.title}</Link></h3>
    <p className="post-date mono">{t.published} <time dateTime={post.date}>{formatPostDate(post.date, lang)}</time></p>
  </article>)}</div>;
}