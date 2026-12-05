import { Button } from '@/components/ui/button';
import { languages, type Lang } from '@/lib/i18n';

export function LanguageSwitch({ lang, onChange, label }: { lang: Lang; onChange: (lang: Lang) => void; label: string }) {
  return <div className="lang-switch" role="group" aria-label={label}>{languages.map(language => <Button key={language.id} size="sm" variant={lang === language.id ? 'secondary' : 'ghost'} aria-pressed={lang === language.id} title={language.name} onClick={() => onChange(language.id)}>{language.label}</Button>)}</div>;
}
