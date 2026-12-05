import { useState } from 'react';
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ExternalLink } from '@/components/ExternalLink';
import { LanguageSwitch } from '@/components/LanguageSwitch';
import { profile } from '@/features/portfolio/data';
import { jumpToSection } from '@/features/portfolio/jump-to-section';
import { useLanguage } from '@/hooks/use-language';

export function SiteHeader() {
  const { lang, changeLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigation = [
    { label: t.nav.impact, href: '#impact' },
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.skills, href: '#skills' },
    { label: t.nav.match, href: '#match' },
    { label: t.nav.contact, href: '#contact' },
    { label: t.blog.nav, href: '#posts' },
  ];

  return <header className="site-header">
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
        <Button className="mobile-menu-button" variant="ghost" size="icon" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? t.closeNav : t.openNav} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</Button>
      </div>
    </div>
    {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{navigation.map(item => <a key={item.href} href={item.href} onClick={event => { setMenuOpen(false); jumpToSection(event); }}>{item.label}</a>)}</nav>}
  </header>;
}
