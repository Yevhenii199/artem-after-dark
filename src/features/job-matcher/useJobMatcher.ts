import { useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { matchJobDescription } from './job-match.functions';
import type { JobMatch } from './types';
import type { Dictionary, Lang } from '@/lib/i18n';

export function useJobMatcher(t: Dictionary['match'], lang: Lang) {
  const run = useServerFn(matchJobDescription);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<JobMatch | null>(null);

  async function analyze() {
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const response = await run({ data: { jobDescription: text, lang } });
      if (response.error) setError(response.error);
      else if (response.result) setResult(response.result);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t.failed);
    } finally {
      setLoading(false);
    }
  }

  return { text, setText, loading, error, result, analyze };
}
