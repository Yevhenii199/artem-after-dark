import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { postSummaries } from '@/features/blog/post-index.generated';
import { useLanguage } from '@/hooks/use-language';
import { PostList } from './PostList';
import { RssLink } from './BlogLayout';

export function LatestPostsSection() {
  const { lang, t } = useLanguage();
  return <section id="posts" className="section latest-posts">
    <div className="page-width"><div className="posts-heading"><div className="flex items-center gap-3"><h2 className="mono">{t.blog.latest}</h2><RssLink label={t.blog.rss} /></div><Button asChild variant="ghost"><Link to="/blog">{t.blog.seeAll}<ArrowUpRight /></Link></Button></div><PostList posts={postSummaries.slice(0, 2)} t={t.blog} lang={lang} /></div>
  </section>;
}
