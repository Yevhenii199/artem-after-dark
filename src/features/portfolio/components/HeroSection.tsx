import { ArrowDown, ArrowUpRight, Code2, FileDown, Globe2, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cv, profile } from '@/features/portfolio/data';
import { jumpToSection } from '@/features/portfolio/jump-to-section';
import { useLanguage } from '@/hooks/use-language';
import { CopyEmail } from './CopyEmail';

export function HeroSection() {
  const { t } = useLanguage();
  return <section className="hero" aria-label="Introduction">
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
          <CopyEmail />
        </div>
        <div className="hero-meta mono"><span><MapPin />{t.location}</span><span><Globe2 />{t.remote}</span><span><Code2 />Swift · SwiftUI · UIKit</span></div>
      </div>
      <figure className="hero-portrait"><img src="/images/artem-portrait.jpg" alt="Artem Shyianov" width={960} height={720} fetchPriority="high" /></figure>
    </div>
    <div className="hero-caption mono">{t.caption}</div>
  </section>;
}
