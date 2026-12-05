import { useLanguage } from '@/hooks/use-language';
import { SectionHeading } from './SectionHeading';

export function BackgroundSection() {
  const { t } = useLanguage();
  return <section className="section" aria-label={t.background.aria}>
    <div className="page-width">
      <SectionHeading number="05" label={t.background.label} title={t.background.title} />
      <div className="background-grid"><div><p className="background-label mono">{t.background.education}</p><h3>{t.background.degree}</h3><p>{t.background.university[0]}<br />{t.background.university[1]}</p><p className="mono mt-3">2002 — 2008</p></div><div><p className="background-label mono">{t.background.languages}</p><div className="language-row"><span>{t.background.english}</span><span>{t.background.englishLevel}</span></div><div className="language-row"><span>{t.background.ukrainian}</span><span>{t.background.native}</span></div></div></div>
    </div>
  </section>;
}
