import { describe, expect, it } from 'vitest';
import { filterSkills, metrics, profile } from '@/lib/portfolio';

describe('Portfolio facts', () => {
  it('positions Artem for strictly remote roles', () => {
    expect(profile.workPreference).toBe('Remote only');
  });
  it('reports 11+ years of production experience', () => {
    expect(metrics[0]?.value).toBe('11+');
  });
  it('reports 99.98% crash-free users', () => {
    expect(metrics[1]?.value).toBe('99.98');
    expect(metrics[1]?.unit).toBe('%');
  });
  it('reports approximately 80% migration', () => {
    expect(metrics[2]?.value).toBe('~80');
    expect(metrics[2]?.unit).toBe('%');
  });
  it('reports 73% unit test coverage', () => {
    expect(metrics[3]?.value).toBe('73');
    expect(metrics[3]?.unit).toBe('%');
  });
  it('uses the provided contact address', () => {
    expect(profile.email).toBe('artem.shyianov@gmail.com');
  });
  it('links to the provided LinkedIn profile', () => {
    expect(profile.linkedin).toBe('https://www.linkedin.com/in/artiom-sh/');
  });
});

describe('Skill filtering', () => {
  it('combines category with case-insensitive search', () => {
    const result = filterSkills('growth', '  STORE  ');
    expect(result).toHaveLength(1);
    expect(result[0]?.id).toBe('growth');
    expect(result[0]?.skills).toEqual(['StoreKit']);
  });
  it('returns no skills for an unmatched query', () => {
    expect(filterSkills('all', 'nonexistent-framework')).toEqual([]);
  });
});