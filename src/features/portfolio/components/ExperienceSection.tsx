import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { localizedExperience } from '@/lib/i18n';
import { useLanguage } from '@/hooks/use-language';
import { SectionHeading } from './SectionHeading';

export function ExperienceSection() {
  const { lang, t } = useLanguage();
  const [allRoles, setAllRoles] = useState(false);
  const roles = localizedExperience(lang);

  return <section id="experience" className="section">
    <div className="page-width">
      <SectionHeading number="02" label={t.experience.label} title={t.experience.title}>{t.experience.subtitle}</SectionHeading>
      <div>{roles.slice(0, allRoles ? undefined : 3).map((job, i) => <article className="timeline-entry" key={i}>
        <div className="timeline-period"><p className="timeline-date mono"><span className="timeline-dot" />{job.date}</p>{job.current && <span className="current-tag mono">{t.experience.current}</span>}</div>
        <div><div className="experience-title"><h3>{job.title}</h3></div><p className="experience-domain">{job.domain}</p><p className="experience-summary">{job.summary}</p><ul className="experience-points">{job.points.map(point => <li key={point}>{point}</li>)}</ul><div className="tag-list">{job.tags.map(tag => <span className="skill-tag mono" key={tag}>{tag}</span>)}</div></div>
      </article>)}</div>
      {roles.length > 3 && <Button variant="outline" className="mt-6" aria-expanded={allRoles} onClick={() => setAllRoles(!allRoles)}>{allRoles ? t.experience.less : t.experience.more(roles.length - 3)}<ArrowDown className={allRoles ? 'rotate-180' : ''} /></Button>}
    </div>
  </section>;
}
