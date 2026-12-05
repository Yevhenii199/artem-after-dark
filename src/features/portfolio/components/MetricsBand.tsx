import { localizedMetrics } from '@/lib/i18n';
import { useLanguage } from '@/hooks/use-language';

export function MetricsBand() {
  const { lang } = useLanguage();
  return <div className="metric-band" aria-label="Engineering impact metrics">
    <div className="page-width metrics-grid">{localizedMetrics(lang).map(metric => <div className="metric" key={metric.value}>
      <div className="metric-value">{metric.value}<span className="metric-unit">{metric.unit}</span></div>
      <p className="metric-label">{metric.label}</p><p className="metric-detail">{metric.detail}</p>
    </div>)}</div>
  </div>;
}
