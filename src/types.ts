export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  role: string;
  duration: string;
  status: 'completed' | 'in_progress' | 'prototype';
  imageUrl: string;
  features: string[];
  prototypeData?: {
    terminalLogs: string[];
    interactiveActionLabel: string;
    interactiveResponse: string;
    schema: Record<string, string | number>;
  };
}

export interface Milestone {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  achievement?: string;
  type: 'award' | 'learning' | 'competition';
}

export interface Skill {
  name: string;
  level: number; // 0 - 100
  category: 'frontend' | 'iot' | 'startup' | 'backend';
  years: number;
  snippet: string;
}
