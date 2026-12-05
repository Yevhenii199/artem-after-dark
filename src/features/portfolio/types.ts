export interface Profile {
  name: string;
  email: string;
  linkedin: string;
  github: string;
  location: string;
  workPreference: string;
}

export interface CvDownload {
  path: string;
  filename: string;
  label: string;
}

export interface Metric {
  value: string;
  unit: string;
  label: string;
  detail: string;
}

export interface Experience {
  date: string;
  title: string;
  domain: string;
  current: boolean;
  summary: string;
  points: string[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  short: string;
  skills: string[];
}
