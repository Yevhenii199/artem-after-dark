import { LatestPostsSection } from '@/features/blog/components/LatestPostsSection';
import { JobMatcher } from '@/features/job-matcher/JobMatcher';
import { useLanguage } from '@/hooks/use-language';
import { BackgroundSection } from './components/BackgroundSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { ImpactSection } from './components/ImpactSection';
import { MetricsBand } from './components/MetricsBand';
import { PortfolioFooter } from './components/PortfolioFooter';
import { SectionHeading } from './components/SectionHeading';
import { SiteHeader } from './components/SiteHeader';
import { SkillsSection } from './components/SkillsSection';

export function PortfolioPage() {
  const { t } = useLanguage();
  return <>
    <SiteHeader />
    <main id="top">
      <HeroSection />
      <MetricsBand />
      <ImpactSection />
      <ExperienceSection />
      <SkillsSection />
      <section id="match" className="section"><div className="page-width"><SectionHeading number="04" label={t.match.label} title={t.match.title}>{t.match.subtitle}</SectionHeading><JobMatcher /></div></section>
      <BackgroundSection />
      <LatestPostsSection />
      <ContactSection />
    </main>
    <PortfolioFooter />
  </>;
}
