import { describe, expect, it } from 'vitest';
import { experience, metrics, skillGroups } from '@/lib/portfolio';
import { __translationsForTests as tr, localizedExperience, localizedMetrics } from '@/lib/i18n';

describe('Ukrainian translation', () => {
  it('translates every experience entry with the same number of points', () => {
    expect(tr.ukExperience).toHaveLength(experience.length);
    tr.ukExperience.forEach((job, i) => expect(job.points).toHaveLength(experience[i]!.points.length));
  });
  it('keeps metric values unchanged', () => {
    expect(localizedMetrics('uk').map(m => m.value)).toEqual(metrics.map(m => m.value));
    expect(tr.ukMetrics).toHaveLength(metrics.length);
  });
  it('covers every skill category', () => {
    skillGroups.forEach(g => expect(tr.ukSkillGroups[g.id]).toBeDefined());
  });
  it('returns original English content for en', () => {
    expect(localizedExperience('en')).toEqual(experience);
  });
});
