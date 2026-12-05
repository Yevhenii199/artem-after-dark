import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { profile } from '@/features/portfolio/data';
import { useLanguage } from '@/hooks/use-language';

export function CopyEmail() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus('copied');
      window.setTimeout(() => setStatus('idle'), 2500);
    } catch {
      setStatus('failed');
    }
  }

  return <>
    <Button variant="outline" size="icon" onClick={copy} title={status === 'copied' ? t.emailCopied : t.copyEmail} aria-label={t.copyEmail}>
      {status === 'copied' ? <Check /> : <Copy />}
    </Button>
    <span role="status" className="sr-only">{status === 'copied' ? t.copiedStatus : status === 'failed' ? t.copyFailed : ''}</span>
  </>;
}
