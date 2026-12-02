import { useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { matchJobDescription, type JobMatch } from '@/lib/job-match.functions';
import type { Dictionary, Lang } from '@/lib/i18n';

export function JobMatcher({ t, lang }: { t: Dictionary['match']; lang: Lang }) {
  const run = useServerFn(matchJobDescription);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<JobMatch | null>(null);

  async function analyze() {
    setLoading(true); setError(''); setResult(null);
    try {
      const res = await run({ data: { jobDescription: text, lang } });
      if (res.error) setError(res.error); else if (res.result) setResult(res.result);
    } catch (e) { setError(e instanceof Error ? e.message : t.failed); }
    finally { setLoading(false); }
  }

  return <div className="fit-card space-y-4">
    <textarea aria-label={t.aria} value={text} onChange={e => setText(e.target.value)} rows={8} placeholder={t.placeholder} className="w-full rounded-md border border-border bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={analyze} disabled={loading || text.trim().length < 40}>{loading ? <Loader2 className="animate-spin" /> : <Sparkles />}{loading ? t.running : t.run}</Button>
      <span className="text-xs text-muted-foreground">{t.note}</span>
    </div>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    {result && <div className="space-y-5 pt-2" aria-live="polite">
      <div className="flex items-baseline gap-3"><span className="metric-value">{result.score}<span className="metric-unit">%</span></span><span className="text-sm text-muted-foreground">{t.fit}</span></div>
      <p>{result.summary}</p>
      <ul className="space-y-3">{result.highlights.map((h, i) => <li key={i} className="border-l-2 border-primary pl-3"><p className="font-semibold">{h.role}</p><p className="text-sm">{h.reason}</p><p className="text-sm text-muted-foreground">{h.evidence}</p></li>)}</ul>
      {result.matchedSkills.length > 0 && <div><p className="background-label mono mb-2">{t.matched}</p><div className="tag-list">{result.matchedSkills.map(s => <span className="skill-tag" key={s}>{s}</span>)}</div></div>}
      {result.gaps.length > 0 && <div><p className="background-label mono mb-2">{t.gaps}</p><ul className="list-disc pl-5 text-sm text-muted-foreground">{result.gaps.map(g => <li key={g}>{g}</li>)}</ul></div>}
    </div>}
  </div>;
}
