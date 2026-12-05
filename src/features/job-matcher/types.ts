export interface JobMatchHighlight {
  role: string;
  reason: string;
  evidence: string;
}

export interface JobMatch {
  score: number;
  summary: string;
  highlights: JobMatchHighlight[];
  matchedSkills: string[];
  gaps: string[];
}

export type JobMatchResponse = { result: JobMatch; error?: never } | { result?: never; error: string };
