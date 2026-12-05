import { ArrowUpRight, MapPin } from 'lucide-react';
import { jumpToSection } from '@/features/portfolio/jump-to-section';
import { useLanguage } from '@/hooks/use-language';

export function PortfolioFooter() {
  const { t } = useLanguage();
  return <footer className="page-width footer mono"><span>© {new Date().getFullYear()} Artem Shyianov</span><span><MapPin />{t.footer.location}</span><a href="#top" onClick={jumpToSection} className="flex items-center gap-2">{t.footer.top}<ArrowUpRight /></a></footer>;
}
