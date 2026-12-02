import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { experience, metrics, skillGroups } from './portfolio';

export type JobMatch = {
  score: number;
  summary: string;
  highlights: { role: string; reason: string; evidence: string }[];
  matchedSkills: string[];
  gaps: string[];
};

const resultSchema = z.object({
  score: z.number(),
  summary: z.string(),
  highlights: z.array(z.object({ role: z.string(), reason: z.string(), evidence: z.string() })),
  matchedSkills: z.array(z.string()),
  gaps: z.array(z.string()),
});

export const matchJobDescription = createServerFn({ method: 'POST' })
  .inputValidator((input: { jobDescription: string; lang?: string }) => {
    const text = String(input?.jobDescription ?? '').trim();
    if (text.length < 40) throw new Error('Please paste a longer job description (at least 40 characters).');
    if (text.length > 12000) throw new Error('Job description is too long (max 12,000 characters).');
    return { jobDescription: text, lang: input?.lang === 'uk' ? 'uk' : 'en' };
  })
  .handler(async ({ data }): Promise<{ result?: JobMatch; error?: string }> => {
    const apiKey = process.env['LOVABLE_API_KEY'];
    if (!apiKey) return { error: 'AI is not configured.' };
    const { createOpenAI } = await import('@ai-sdk/openai');
    const { streamText } = await import('ai');
    const provider = createOpenAI({
      baseURL: 'https://ai.gateway.lovable.dev/v1',
      apiKey,
      headers: { 'Lovable-API-Key': apiKey, 'X-Lovable-AIG-SDK': 'vercel-ai-sdk' },
    });
    const portfolio = JSON.stringify({
      experience: experience.map(({ date, title, domain, points, tags }) => ({ date, title, domain, points, tags })),
      metrics, skills: skillGroups.flatMap(g => g.skills),
    });
    const system = `You match a job description against Artem Shyianov's portfolio (Senior iOS Engineer, remote only). Use ONLY facts from the portfolio JSON; never invent experience or name clients. "role" must be "<title> (<date>)" from the portfolio. Score 0-100. Keep evidence short and quoted/paraphrased from the portfolio. List up to 6 highlights, matched skills present in both, and honest gaps (requirements not evidenced). Write summary, reason, evidence and gaps in ${'${'}data.lang === 'uk' ? 'Ukrainian' : 'English'}. Reply with JSON only matching: {"score":number,"summary":string,"highlights":[{"role":string,"reason":string,"evidence":string}],"matchedSkills":string[],"gaps":string[]}.\n\nPORTFOLIO JSON:\n${portfolio}`;
    try {
      const result = streamText({
        model: provider.responses('openai/gpt-6.1-sol'),
        system,
        messages: [{ role: 'user', content: `JOB DESCRIPTION (json response):\n${data.jobDescription}` }],
        maxRetries: 0,
        providerOptions: { openai: { store: false, forceReasoning: true, reasoningEffort: 'low', include: ['reasoning.encrypted_content'] } },
      });
      const text = await result.text;
      const match = text.match(/\{[\s\S]*\}/);
      if (!match) return { error: 'The AI returned no result. Please try again.' };
      const parsed = resultSchema.parse(JSON.parse(match[0]));
      return { result: { ...parsed, score: Math.max(0, Math.min(100, Math.round(parsed.score))) } };
    } catch (err) {
      console.error('job match failed', err);
      const status = (err as { statusCode?: number })?.statusCode;
      if (status === 429) return { error: 'Too many requests right now. Please try again in a minute.' };
      if (status === 402) return { error: 'AI credits are exhausted for this site.' };
      return { error: 'Could not analyze the job description. Please try again.' };
    }
  });
