import { useEffect, useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { Rss } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getDictionary, languages, type Dictionary, type Lang } from '@/lib/i18n';

export function useBlogLanguage() {
  const [lang, setLang] = useState<Lang>('en');
  useEffect(() => {
    const saved = window.localStorage.getItem('lang');
    if (saved === 'en' || saved === 'uk') setLang(saved);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  function changeLang(next: Lang) {
    setLang(next);
    window.localStorage.setItem('lang', next);
  }
  return { lang, changeLang, t: getDictionary(lang) };
}

export function RssLink({ label }: { label: string }) {
  return <Button asChild variant="ghost" size="icon"><a href="/rss.xml" aria-label={label} title={label}><Rss /></a></Button>;
}

export function BlogLayout({ children, lang, changeLang, t }: { children: ReactNode; lang: Lang; changeLang: (lang: Lang) => void; t: Dictionary }) {
  return <>
    <header className="site-header"><div className="page-width nav-inner blog-nav">
      <Link to="/" className="brand"><span className="brand-mark">as.</span><span>Artem Shyianov</span></Link>
      <div className="flex items-center gap-2">
        <Button asChild variant="ghost" size="sm"><Link to="/">{t.blog.home}</Link></Button>
        <div className="lang-switch" role="group" aria-label={t.language}>{languages.map(language => <Button key={language.id} variant={lang === language.id ? 'secondary' : 'ghost'} size="sm" aria-pressed={lang === language.id} onClick={() => changeLang(language.id)} title={language.name}>{language.label}</Button>)}</div>
      </div>
    </div></header>
    {children}
    <footer className="page-width footer mono"><span>Artem Shyianov · {t.blog.nav}</span><RssLink label={t.blog.rss} /></footer>
  </>;
}