import { useState } from 'react';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { filterSkills, skillGroups } from '@/features/portfolio/data';
import { localizeGroup } from '@/lib/i18n';
import { useLanguage } from '@/hooks/use-language';
import { SectionHeading } from './SectionHeading';

export function SkillsSection() {
  const { lang, t } = useLanguage();
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const visibleSkills = filterSkills(category, query).map(group => localizeGroup(group, lang));

  return <section id="skills" className="section">
    <div className="page-width">
      <SectionHeading number="03" label={t.skills.label} title={t.skills.title}>{t.skills.subtitle}</SectionHeading>
      <div className="skills-toolbar">
        <div className="skills-filters" role="group" aria-label={t.skills.filterAria}><Button variant={category === 'all' ? 'secondary' : 'ghost'} aria-pressed={category === 'all'} onClick={() => setCategory('all')}>{t.skills.all}</Button>{skillGroups.map(group => localizeGroup(group, lang)).map(group => <Button key={group.id} variant={category === group.id ? 'secondary' : 'ghost'} aria-pressed={category === group.id} onClick={() => setCategory(group.id)}>{group.short}</Button>)}</div>
        <label className="skill-search"><Search /><input aria-label={t.skills.search} placeholder={t.skills.placeholder} value={query} onChange={event => setQuery(event.target.value)} /></label>
      </div>
      <div aria-live="polite">{visibleSkills.map(group => <div className="skills-group" key={group.id}><h3>{group.title}</h3><div className="tag-list">{group.skills.map(skill => <span className="skill-tag" key={skill}>{skill}</span>)}</div></div>)}{visibleSkills.length === 0 && <p className="text-sm text-muted-foreground py-8">{t.skills.none(query)} <Button variant="link" onClick={() => { setQuery(''); setCategory('all'); }}>{t.skills.clear}</Button></p>}</div>
    </div>
  </section>;
}
