import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowDown, ArrowUpRight, Check, Code2, Copy, FileDown, Github, Globe2, Layers3, Linkedin, LockKeyhole, Mail, MapPin, Menu, Search, ShieldCheck, Sparkles, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ExternalLink } from '@/components/ExternalLink';
import { cv, filterSkills, profile, skillGroups } from '@/lib/portfolio';
import { getDictionary, languages, localizedExperience, localizedMetrics, localizeGroup, type Dictionary, type Lang } from '@/lib/i18n';
import { JobMatcher } from '@/components/JobMatcher';
import { PostList } from '@/components/PostList';
import { RssLink } from '@/components/BlogLayout';
import { posts } from '@/lib/posts';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Artem Shyianov — Senior iOS Engineer · Remote' },
    { name: 'description', content: '11+ years building resilient iOS and macOS applications. SwiftUI modernization, 99.98% crash-free stability, and end-to-end technical ownership. Warsaw. Remote only.' },
    { property: 'og:title', content: 'Artem Shyianov — Senior iOS Engineer' },
    { property: 'og:description', content: 'Modern Apple platforms. Proven engineering impact. Explore experience, technical skills, and fit for remote Senior iOS roles.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ], links: [{ rel: 'alternate', type: 'application/rss+xml', title: 'Artem Shyianov — Engineering Notes', href: '/rss.xml' }] }),
  component: Index,
});

function jumpToSection(event: MouseEvent<HTMLAnchorElement>) {
  const id = event.currentTarget.hash.slice(1);
  if (!id) return;
  event.preventDefault();
  window.requestAnimationFrame(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function CopyEmail({ t }: { t: Dictionary }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus('copied');
      window.setTimeout(() => setStatus('idle'), 2500);
    } catch {
      setStatus('failed');
    }
  }
  return <>
    <Button variant="outline" size="icon" onClick={copy} title={status === 'copied' ? t.emailCopied : t.copyEmail} aria-label={t.copyEmail}>
      {status === 'copied' ? <Check /> : <Copy />}
    </Button>
    <span role="status" className="sr-only">{status === 'copied' ? t.copiedStatus : status === 'failed' ? t.copyFailed : ''}</span>
  </>;
}

function SectionHeading({ number, label, title, children }: { number: string; label: string; title: string; children?: React.ReactNode }) {
  return <div className="section-heading">
    <div><div className="eyebrow mono"><span className="number">{number} /</span>{label}</div><h2>{title}</h2></div>
    {children && <p className="section-subtitle">{children}</p>}
  </div>;
}

function LanguageSwitch({ lang, onChange, label }: { lang: Lang; onChange: (lang: Lang) => void; label: string }) {
  return <div className="lang-switch" role="group" aria-label={label}>{languages.map(l => <Button key={l.id} size="sm" variant={lang === l.id ? 'secondary' : 'ghost'} aria-pressed={lang === l.id} title={l.name} onClick={() => onChange(l.id)}>{l.label}</Button>)}</div>;
}

const fitIcons = [Code2, Layers3, ShieldCheck];
const tagIcons = [Globe2, ArrowUpRight, Sparkles];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [lang, setLang] = useState<Lang>('en');
  const [allRoles, setAllRoles] = useState(false);
  useEffect(() => {
    const saved = window.localStorage.getItem('lang');
    if (saved === 'uk' || saved === 'en') setLang(saved);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  function changeLang(next: Lang) { setLang(next); window.localStorage.setItem('lang', next); }
  const t = getDictionary(lang);
  const visibleSkills = filterSkills(category, query).map(group => localizeGroup(group, lang));
  const navigation = [
    { label: t.nav.impact, href: '#impact' },
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.skills, href: '#skills' },
    { label: t.nav.match, href: '#match' },
    { label: t.nav.contact, href: '#contact' },
    { label: t.blog.nav, href: '#posts' },
  ];

  return <>
    <header className="site-header">
      <div className="page-width nav-inner">
        <a href="#top" onClick={jumpToSection} className="brand" aria-label={t.backToTopAria}><span className="brand-mark">as.</span>Artem Shyianov<span className="text-muted-foreground font-normal hidden lg:inline">{t.role}</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href} onClick={jumpToSection}>{item.label}</a>)}</nav>
        <div className="header-socials">
          <LanguageSwitch lang={lang} onChange={changeLang} label={t.language} />
          <span className="separator" />
          <Button asChild size="icon" variant="ghost"><ExternalLink href={profile.linkedin} aria-label="LinkedIn" title="LinkedIn"><Linkedin /></ExternalLink></Button>
          <Button asChild size="icon" variant="ghost"><ExternalLink href={profile.github} aria-label="GitHub" title="GitHub"><Github /></ExternalLink></Button>
          <span className="separator" />
          <Button asChild size="icon" variant="ghost"><a href={`mailto:${profile.email}`} aria-label={t.sendEmail} title={t.sendEmail}><Mail /></a></Button>
        </div>
        <div className="mobile-controls"><LanguageSwitch lang={lang} onChange={changeLang} label={t.language} />
        <Button className="mobile-menu-button" variant="ghost" size="icon" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? t.closeNav : t.openNav} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</Button></div>
      </div>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{navigation.map(item => <a key={item.href} href={item.href} onClick={event => { setMenuOpen(false); jumpToSection(event); }}>{item.label}</a>)}</nav>}
    </header>

    <main id="top">
      <section className="hero" aria-label="Introduction">
        <img className="hero-art" src="/images/engineering-hero.png" alt={t.heroAlt} fetchPriority="high" />
        <div className="page-width hero-inner">
          <div className="hero-copy">
            <p className="hero-name">Artem Shyianov <span className="text-muted-foreground">{t.heroRole}</span></p>
            <h1>{t.heroTitle[0]}<br /><span>{t.heroTitle[1]}</span>{t.heroTitle[2]}<br />{t.heroTitle[3]}</h1>
            <p className="hero-summary">{t.heroSummary}</p>
            <div className="hero-actions">
              <Button asChild><a href={`mailto:${profile.email}`}><Mail />{t.talk}<ArrowUpRight /></a></Button>
              <Button asChild variant="outline"><a href={cv.path} download={cv.filename}><FileDown />{t.downloadCv}</a></Button>
              <Button asChild variant="outline"><a href="#impact" onClick={jumpToSection}>{t.explore}<ArrowDown /></a></Button>
              <CopyEmail t={t} />
            </div>
            <div className="hero-meta mono"><span><MapPin />{t.location}</span><span><Globe2 />{t.remote}</span><span><Code2 />Swift · SwiftUI · UIKit</span></div>
          </div>
          <figure className="hero-portrait">
            <img src="/images/artem-portrait.jpg" alt="Artem Shyianov" width={960} height={720} fetchPriority="high" />
          </figure>
        </div>
        <div className="hero-caption mono">{t.caption}</div>
      </section>

      <div className="metric-band" aria-label="Engineering impact metrics">
        <div className="page-width metrics-grid">{localizedMetrics(lang).map(metric => <div className="metric" key={metric.value}>
          <div className="metric-value">{metric.value}<span className="metric-unit">{metric.unit}</span></div>
          <p className="metric-label">{metric.label}</p><p className="metric-detail">{metric.detail}</p>
        </div>)}</div>
      </div>

      <section id="impact" className="section">
        <div className="page-width">
          <SectionHeading number="01" label={t.impact.label} title={t.impact.title}>{t.impact.subtitle}</SectionHeading>
          <div className="fit-grid">{t.impact.cards.map((card, i) => { const Icon = fitIcons[i] ?? Code2; const TagIcon = tagIcons[i] ?? Globe2; return <article className="fit-card" key={i}><div className="fit-icon"><Icon /></div><h3>{card.title}</h3><p>{card.text}</p><div className="fit-tag mono"><TagIcon className="size-3" />{card.tag}</div></article>; })}</div>
          <p className="nda-note"><LockKeyhole />{t.impact.nda}</p>
        </div>
      </section>

      <section id="experience" className="section">
        <div className="page-width">
          <SectionHeading number="02" label={t.experience.label} title={t.experience.title}>{t.experience.subtitle}</SectionHeading>
          <div>{localizedExperience(lang).slice(0, allRoles ? undefined : 3).map((job, i) => <article className="timeline-entry" key={i}>
            <div className="timeline-period"><p className="timeline-date mono"><span className="timeline-dot" />{job.date}</p>{job.current && <span className="current-tag mono">{t.experience.current}</span>}</div>
            <div><div className="experience-title"><h3>{job.title}</h3></div><p className="experience-domain">{job.domain}</p><p className="experience-summary">{job.summary}</p><ul className="experience-points">{job.points.map(point => <li key={point}>{point}</li>)}</ul><div className="tag-list">{job.tags.map(tag => <span className="skill-tag mono" key={tag}>{tag}</span>)}</div></div>
          </article>)}</div>
          {localizedExperience(lang).length > 3 && <Button variant="outline" className="mt-6" aria-expanded={allRoles} onClick={() => setAllRoles(!allRoles)}>{allRoles ? t.experience.less : t.experience.more(localizedExperience(lang).length - 3)}<ArrowDown className={allRoles ? 'rotate-180' : ''} /></Button>}
        </div>
      </section>

      <section id="skills" className="section">
        <div className="page-width">
          <SectionHeading number="03" label={t.skills.label} title={t.skills.title}>{t.skills.subtitle}</SectionHeading>
          <div className="skills-toolbar">
            <div className="skills-filters" role="group" aria-label={t.skills.filterAria}><Button variant={category === 'all' ? 'secondary' : 'ghost'} aria-pressed={category === 'all'} onClick={() => setCategory('all')}>{t.skills.all}</Button>{skillGroups.map(g => localizeGroup(g, lang)).map(group => <Button key={group.id} variant={category === group.id ? 'secondary' : 'ghost'} aria-pressed={category === group.id} onClick={() => setCategory(group.id)}>{group.short}</Button>)}</div>
            <label className="skill-search"><Search /><input aria-label={t.skills.search} placeholder={t.skills.placeholder} value={query} onChange={event => setQuery(event.target.value)} /></label>
          </div>
          <div aria-live="polite">{visibleSkills.map(group => <div className="skills-group" key={group.id}><h3>{group.title}</h3><div className="tag-list">{group.skills.map(skill => <span className="skill-tag" key={skill}>{skill}</span>)}</div></div>)}{visibleSkills.length === 0 && <p className="text-sm text-muted-foreground py-8">{t.skills.none(query)} <Button variant="link" onClick={() => { setQuery(''); setCategory('all'); }}>{t.skills.clear}</Button></p>}</div>
        </div>
      </section>

      <section id="match" className="section">
        <div className="page-width">
          <SectionHeading number="04" label={t.match.label} title={t.match.title}>{t.match.subtitle}</SectionHeading>
          <JobMatcher t={t.match} lang={lang} />
        </div>
      </section>

      <section className="section" aria-label={t.background.aria}>
        <div className="page-width">
          <SectionHeading number="05" label={t.background.label} title={t.background.title} />
          <div className="background-grid"><div><p className="background-label mono">{t.background.education}</p><h3>{t.background.degree}</h3><p>{t.background.university[0]}<br />{t.background.university[1]}</p><p className="mono mt-3">2002 — 2008</p></div><div><p className="background-label mono">{t.background.languages}</p><div className="language-row"><span>{t.background.english}</span><span>{t.background.englishLevel}</span></div><div className="language-row"><span>{t.background.ukrainian}</span><span>{t.background.native}</span></div></div></div>
        </div>
      </section>

      <section id="posts" className="section latest-posts">
        <div className="page-width"><div className="posts-heading"><div className="flex items-center gap-3"><h2 className="mono">{t.blog.latest}</h2><RssLink label={t.blog.rss} /></div><Button asChild variant="ghost"><Link to="/blog">{t.blog.seeAll}<ArrowUpRight /></Link></Button></div><PostList posts={posts.slice(0, 2)} t={t.blog} lang={lang} /></div>
      </section>

      <section id="contact" className="contact-section">
        <div className="page-width contact-layout"><div><div className="availability mono"><span className="status-dot" />{t.contact.badge}</div><h2>{t.contact.title[0]}<br /><span>{t.contact.title[1]}</span></h2><p>{t.contact.text[0]}<br />{t.contact.text[1]}</p></div><div><div className="contact-email"><a href={`mailto:${profile.email}`}>{profile.email}</a><CopyEmail t={t} /></div><div className="social-links"><a href={cv.path} download={cv.filename}><FileDown />{t.downloadCv}</a><ExternalLink href={profile.linkedin}><Linkedin />LinkedIn<ArrowUpRight /></ExternalLink><ExternalLink href={profile.github}><Github />GitHub<ArrowUpRight /></ExternalLink><a href={`mailto:${profile.email}`}>{t.sendEmail}<ArrowUpRight /></a></div></div></div>
      </section>
    </main>
    <footer className="page-width footer mono"><span>© {new Date().getFullYear()} Artem Shyianov</span><span><MapPin />{t.footer.location}</span><a href="#top" onClick={jumpToSection} className="flex items-center gap-2">{t.footer.top}<ArrowUpRight /></a></footer>
  </>;
}
