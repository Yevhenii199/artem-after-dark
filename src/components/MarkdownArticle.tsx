import { useRef, useState, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Dictionary } from '@/lib/i18n';

function CodeBlock({ children, t }: { children: ReactNode; t: Dictionary['blog'] }) {
  const code = useRef<HTMLPreElement>(null);
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  async function copy() {
    const text = code.current?.textContent;
    if (text === undefined) return;
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  }
  return <div className="code-block">
    <Button className="code-copy" variant="secondary" size="sm" onClick={copy} aria-label={status === 'copied' ? t.copied : t.copy}>{status === 'copied' ? <Check /> : <Copy />}{status === 'copied' ? t.copied : t.copy}</Button>
    <pre ref={code}>{children}</pre>
    <span role="status" className={status === 'failed' ? 'code-copy-error' : 'sr-only'}>{status === 'failed' ? t.copyFailed : status === 'copied' ? t.copied : ''}</span>
  </div>;
}

export function MarkdownArticle({ content, t }: { content: string; t: Dictionary['blog'] }) {
  return <div className="article-prose"><ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[[rehypeHighlight, { detect: false, ignoreMissing: true }]]} components={{
    pre: ({ children }) => <CodeBlock t={t}>{children}</CodeBlock>,
    table: ({ children }) => <div className="article-table" tabIndex={0}><table>{children}</table></div>,
  }}>{content}</ReactMarkdown></div>;
}