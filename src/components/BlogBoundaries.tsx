import { Link, useRouter, type ErrorComponentProps } from '@tanstack/react-router';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BlogLayout, useBlogLanguage } from './BlogLayout';

export function PostNotFound() {
  const language = useBlogLanguage();
  return <BlogLayout {...language}><main className="blog-width blog-page"><h1 className="mono">{language.t.blog.missing}</h1><p className="text-muted-foreground my-6">{language.t.blog.missingText}</p><Button asChild variant="outline"><Link to="/blog"><ArrowLeft />{language.t.blog.back}</Link></Button></main></BlogLayout>;
}

export function PageError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  const language = useBlogLanguage();
  return <BlogLayout {...language}><main className="blog-width blog-page"><h1 className="mono">{language.t.blog.error}</h1><p className="text-muted-foreground my-6">{error instanceof Error ? error.message : language.t.blog.error}</p><Button variant="outline" onClick={async () => { await router.invalidate(); reset(); }}><RotateCcw />{language.t.blog.retry}</Button></main></BlogLayout>;
}