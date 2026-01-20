
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Resource {
  title: string;
  url: string;
  type: 'Course' | 'Recording' | 'Live' | 'Article';
  source: string;
}

export interface Lab {
  name: string;
  area: string;
  url: string;
  tier: string;
  description: string;
}

export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  skills: string[];
  resources: Resource[];
  assignment: string;
}

export interface Pillar {
  id: string;
  name: string;
  description: string;
  icon: string;
  steps: RoadmapStep[];
  outcomes: string[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
