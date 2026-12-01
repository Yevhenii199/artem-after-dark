import { createFileRoute } from '@tanstack/react-router';
import { useState, type MouseEvent } from 'react';
import { ArrowDown, ArrowUpRight, Check, Code2, Copy, FileDown, Github, Globe2, Layers3, Linkedin, LockKeyhole, Mail, MapPin, Menu, Search, ShieldCheck, Sparkles, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ExternalLink } from '@/components/ExternalLink';
import { cv, experience, filterSkills, metrics, profile, skillGroups } from '@/lib/portfolio';
import { JobMatcher } from '@/components/JobMatcher';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Artem Shyianov — Senior iOS Engineer · Remote' },
    { name: 'description', content: '11+ years building resilient iOS and macOS applications. SwiftUI modernization, 99.98% crash-free stability, and end-to-end technical ownership. Warsaw. Remote only.' },
    { property: 'og:title', content: 'Artem Shyianov — Senior iOS Engineer' },
    { property: 'og:description', content: 'Modern Apple platforms. Proven engineering impact. Explore experience, technical skills, and fit for remote Senior iOS roles.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

const navigation = [
  { label: 'Impact & Fit', href: '#impact' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Job Match', href: '#match' },
  { label: 'Contact', href: '#contact' },
];

function jumpToSection(event: MouseEvent<HTMLAnchorElement>) {
  const id = event.currentTarget.hash.slice(1);
  if (!id) return;
  event.preventDefault();
  window.requestAnimationFrame(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function CopyEmail({ compact = false }: { compact?: boolean }) {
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
    <Button variant="outline" size={compact ? 'icon' : 'default'} onClick={copy} title={status === 'copied' ? 'Email copied' : 'Copy email'} aria-label={compact ? 'Copy email' : undefined}>
      {status === 'copied' ? <Check /> : <Copy />}
      {!compact && (status === 'copied' ? 'Email copied' : 'Copy email')}
    </Button>
    <span role="status" className="sr-only">{status === 'copied' ? 'Email address copied to clipboard' : status === 'failed' ? 'Copy unavailable. Please use the send email link.' : ''}</span>
  </>;
}

function SectionHeading({ number, label, title, children }: { number: string; label: string; title: string; children?: React.ReactNode }) {
  return <div className="section-heading">
    <div><div className="eyebrow mono"><span className="number">{number} /</span>{label}</div><h2>{title}</h2></div>
    {children && <p className="section-subtitle">{children}</p>}
  </div>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const visibleSkills = filterSkills(category, query);

  return <>
    <header className="site-header">
      <div className="page-width nav-inner">
        <a href="#top" onClick={jumpToSection} className="brand" aria-label="Artem Shyianov, back to top"><span className="brand-mark">as.</span>Artem Shyianov<span className="text-muted-foreground font-normal hidden lg:inline">/ iOS Engineer</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href} onClick={jumpToSection}>{item.label}</a>)}</nav>
        <div className="header-socials">
          <Button asChild size="icon" variant="ghost"><ExternalLink href={profile.linkedin} aria-label="LinkedIn" title="LinkedIn"><Linkedin /></ExternalLink></Button>
          <Button asChild size="icon" variant="ghost"><ExternalLink href={profile.github} aria-label="GitHub" title="GitHub"><Github /></ExternalLink></Button>
          <span className="separator" />
          <Button asChild size="icon" variant="ghost"><a href={`mailto:${profile.email}`} aria-label="Send email" title="Send email"><Mail /></a></Button>
        </div>
        <Button className="mobile-menu-button" variant="ghost" size="icon" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</Button>
      </div>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{navigation.map(item => <a key={item.href} href={item.href} onClick={event => { setMenuOpen(false); jumpToSection(event); }}>{item.label}</a>)}</nav>}
    </header>

    <main id="top">
      <section className="hero" aria-label="Introduction">
        <img className="hero-art" src="/images/engineering-hero.png" alt="Sculptural Swift bird in a translucent glass app icon" fetchPriority="high" />
        <div className="page-width hero-inner">
          <div className="hero-copy">
            <p className="hero-name">Artem Shyianov <span className="text-muted-foreground">— Senior iOS Engineer</span></p>
            <h1>Building resilient,<br /><span>high-growth</span> iOS &<br />macOS applications.</h1>
            <p className="hero-summary">11+ years of production engineering across high-load consumer platforms, food delivery, fintech, health, and media. From the first architectural decision to the next App Store release — I own the journey.</p>
            <div className="hero-actions">
              <Button asChild><a href={`mailto:${profile.email}`}><Mail />Let’s talk<ArrowUpRight /></a></Button>
              <Button asChild variant="outline"><a href={cv.path} download={cv.filename}><FileDown />{cv.label}</a></Button>
              <Button asChild variant="outline"><a href="#impact" onClick={jumpToSection}>Explore technical fit<ArrowDown /></a></Button>
              <CopyEmail compact />
            </div>
            <div className="hero-meta mono"><span><MapPin />Warsaw, Poland</span><span><Globe2 />Remote only</span><span><Code2 />Swift · SwiftUI · UIKit</span></div>
          </div>
          <figure className="hero-portrait">
            <img src="/images/artem-portrait.jpg" alt="Artem Shyianov" width={960} height={720} fetchPriority="high" />
          </figure>
        </div>
        <div className="hero-caption mono">BUILT FOR THE APPLE ECOSYSTEM</div>
      </section>

      <div className="metric-band" aria-label="Engineering impact metrics">
        <div className="page-width metrics-grid">{metrics.map(metric => <div className="metric" key={metric.value}>
          <div className="metric-value">{metric.value}<span className="metric-unit">{metric.unit}</span></div>
          <p className="metric-label">{metric.label}</p><p className="metric-detail">{metric.detail}</p>
        </div>)}</div>
      </div>

      <section id="impact" className="section">
        <div className="page-width">
          <SectionHeading number="01" label="IMPACT & FIT" title="The right engineer. Real impact.">Deep Apple platform expertise, a product mindset, and ownership beyond the code.</SectionHeading>
          <div className="fit-grid">
            <article className="fit-card"><div className="fit-icon"><Code2 /></div><h3>Senior / Staff-track iOS Engineer</h3><p>11+ years of hands-on engineering. End-to-end feature ownership, thoughtful technical decisions, and mentorship that elevates the team.</p><div className="fit-tag mono"><Globe2 className="size-3" />REMOTE · FULL OWNERSHIP</div></article>
            <article className="fit-card"><div className="fit-icon"><Layers3 /></div><h3>Architecture & modernization</h3><p>UIKit to SwiftUI. Objective-C to Swift. Modular Swift Packages, clean boundaries, and pragmatic migrations without disrupting production.</p><div className="fit-tag mono"><ArrowUpRight className="size-3" />EVOLVE, DON’T JUST REWRITE</div></article>
            <article className="fit-card"><div className="fit-icon"><ShieldCheck /></div><h3>Growth, monetization & reliability</h3><p>StoreKit, RevenueCat, and Superwall. Experimentation infrastructure, observable systems, and reliable releases that move product metrics.</p><div className="fit-tag mono"><Sparkles className="size-3" />PRODUCT-MINDED ENGINEERING</div></article>
          </div>
          <p className="nda-note"><LockKeyhole />Specific client implementations are covered under NDA. Technical capabilities, architectures, and outcomes are summarized transparently.</p>
        </div>
      </section>

      <section id="experience" className="section">
        <div className="page-width">
          <SectionHeading number="02" label="ENGINEERING EXPERIENCE" title="A track record of moving things forward.">Production experience. Real ownership. Outcomes that stand on their own.</SectionHeading>
          <div>{experience.map(job => <article className="timeline-entry" key={job.date}>
            <div className="timeline-period"><p className="timeline-date mono"><span className="timeline-dot" />{job.date}</p>{job.current && <span className="current-tag mono">CURRENT ROLE</span>}</div>
            <div><div className="experience-title"><h3>{job.title}</h3></div><p className="experience-domain">{job.domain}</p><p className="experience-summary">{job.summary}</p><ul className="experience-points">{job.points.map(point => <li key={point}>{point}</li>)}</ul><div className="tag-list">{job.tags.map(tag => <span className="skill-tag mono" key={tag}>{tag}</span>)}</div></div>
          </article>)}</div>
        </div>
      </section>

      <section id="skills" className="section">
        <div className="page-width">
          <SectionHeading number="03" label="TECHNICAL TOOLKIT" title="Depth where it matters. Breadth where it helps.">Modern frameworks, proven patterns, and the tools to ship with confidence.</SectionHeading>
          <div className="skills-toolbar">
            <div className="skills-filters" role="group" aria-label="Filter skills by category"><Button variant={category === 'all' ? 'secondary' : 'ghost'} aria-pressed={category === 'all'} onClick={() => setCategory('all')}>All skills</Button>{skillGroups.map(group => <Button key={group.id} variant={category === group.id ? 'secondary' : 'ghost'} aria-pressed={category === group.id} onClick={() => setCategory(group.id)}>{group.short}</Button>)}</div>
            <label className="skill-search"><Search /><input aria-label="Search skills" placeholder="Find a skill…" value={query} onChange={event => setQuery(event.target.value)} /></label>
          </div>
          <div aria-live="polite">{visibleSkills.map(group => <div className="skills-group" key={group.id}><h3>{group.title}</h3><div className="tag-list">{group.skills.map(skill => <span className="skill-tag" key={skill}>{skill}</span>)}</div></div>)}{visibleSkills.length === 0 && <p className="text-sm text-muted-foreground py-8">No skills match “{query}”. <Button variant="link" onClick={() => { setQuery(''); setCategory('all'); }}>Clear filters</Button></p>}</div>
        </div>
      </section>

      <section id="match" className="section">
        <div className="page-width">
          <SectionHeading number="04" label="RECRUITER TOOL" title="Paste a role. See the fit.">Paste a job description and AI highlights the most relevant experience from this portfolio.</SectionHeading>
          <JobMatcher />
        </div>
      </section>

      <section className="section" aria-label="Background and languages">
        <div className="page-width">
          <SectionHeading number="05" label="BEYOND THE CODE" title="A solid foundation. A global perspective." />
          <div className="background-grid"><div><p className="background-label mono">EDUCATION</p><h3>Master’s Degree in Automated Systems Software</h3><p>National University of Shipbuilding<br />named after Admiral Makarov</p><p className="mono mt-3">2002 — 2008</p></div><div><p className="background-label mono">LANGUAGES</p><div className="language-row"><span>English</span><span>B2 · Upper-Intermediate</span></div><div className="language-row"><span>Ukrainian</span><span>Native</span></div></div></div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="page-width contact-layout"><div><div className="availability mono"><span className="status-dot" />REMOTE SENIOR iOS ROLES</div><h2>Let’s build something<br /><span>that holds up.</span></h2><p>Looking for an engineer who owns the outcome?<br />I’d love to hear about your team and the challenges ahead.</p></div><div><div className="contact-email"><a href={`mailto:${profile.email}`}>{profile.email}</a><CopyEmail compact /></div><div className="social-links"><a href={cv.path} download={cv.filename}><FileDown />{cv.label}</a><ExternalLink href={profile.linkedin}><Linkedin />LinkedIn<ArrowUpRight /></ExternalLink><ExternalLink href={profile.github}><Github />GitHub<ArrowUpRight /></ExternalLink><a href={`mailto:${profile.email}`}>Send email<ArrowUpRight /></a></div></div></div>
      </section>
    </main>
    <footer className="page-width footer mono"><span>© {new Date().getFullYear()} Artem Shyianov</span><span><MapPin />Warsaw, Poland · Working remotely</span><a href="#top" onClick={jumpToSection} className="flex items-center gap-2">Back to top<ArrowUpRight /></a></footer>
  </>;
}
