import type { ReactNode } from 'react';

export function SectionHeading({ number, label, title, children }: { number: string; label: string; title: string; children?: ReactNode }) {
  return <div className="section-heading">
    <div><div className="eyebrow mono"><span className="number">{number} /</span>{label}</div><h2>{title}</h2></div>
    {children && <p className="section-subtitle">{children}</p>}
  </div>;
}
