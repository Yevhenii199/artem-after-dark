import { ArrowUpRight, FileDown, Github, Linkedin } from 'lucide-react';
import { ExternalLink } from '@/components/ExternalLink';
import { cv, profile } from '@/features/portfolio/data';
import { useLanguage } from '@/hooks/use-language';
import { CopyEmail } from './CopyEmail';

export function ContactSection() {
  const { t } = useLanguage();
  return <section id="contact" className="contact-section">
    <div className="page-width contact-layout"><div><div className="availability mono"><span className="status-dot" />{t.contact.badge}</div><h2>{t.contact.title[0]}<br /><span>{t.contact.title[1]}</span></h2><p>{t.contact.text[0]}<br />{t.contact.text[1]}</p></div><div><div className="contact-email"><a href={`mailto:${profile.email}`}>{profile.email}</a><CopyEmail /></div><div className="social-links"><a href={cv.path} download={cv.filename}><FileDown />{t.downloadCv}</a><ExternalLink href={profile.linkedin}><Linkedin />LinkedIn<ArrowUpRight /></ExternalLink><ExternalLink href={profile.github}><Github />GitHub<ArrowUpRight /></ExternalLink><a href={`mailto:${profile.email}`}>{t.sendEmail}<ArrowUpRight /></a></div></div></div>
  </section>;
}
