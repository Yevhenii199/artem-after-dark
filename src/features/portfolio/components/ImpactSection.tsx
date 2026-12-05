import { ArrowUpRight, Code2, Globe2, Layers3, LockKeyhole, ShieldCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { SectionHeading } from './SectionHeading';

const fitIcons = [Code2, Layers3, ShieldCheck];
const tagIcons = [Globe2, ArrowUpRight, Sparkles];

export function ImpactSection() {
  const { t } = useLanguage();
  return <section id="impact" className="section">
    <div className="page-width">
      <SectionHeading number="01" label={t.impact.label} title={t.impact.title}>{t.impact.subtitle}</SectionHeading>
      <div className="fit-grid">{t.impact.cards.map((card, i) => { const Icon = fitIcons[i] ?? Code2; const TagIcon = tagIcons[i] ?? Globe2; return <article className="fit-card" key={i}><div className="fit-icon"><Icon /></div><h3>{card.title}</h3><p>{card.text}</p><div className="fit-tag mono"><TagIcon className="size-3" />{card.tag}</div></article>; })}</div>
      <p className="nda-note"><LockKeyhole />{t.impact.nda}</p>
    </div>
  </section>;
}
