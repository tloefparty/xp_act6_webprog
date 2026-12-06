export type ThemeMode = 'light' | 'dark' | 'greyscale';

export interface ProfileInfo {
  name: string;
  shortName: string;
  role: string;
  institution: string;
  institutionAcronym: string;
  program: string;
  specialization: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  status: string;
  bio: string;
  aboutExtended: string[];
  traits: string[];
  avatarUrl?: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'Tech' | 'Arts';
  description: string;
  problem?: string;
  solution?: string;
  techStack?: string[];
  features?: string[];
  tools?: string[];
  imageUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  date: string;
  featured?: boolean;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  description: string;
  bullets?: string[];
  type: 'education' | 'leadership' | 'project' | 'work';
  badge?: string;
  imageUrl?: string;
  highlights?: string;
}

export interface CustomFileItem {
  id: string;
  name: string;
  extension: string;
  content: string;
  iconType: 'code' | 'text' | 'image' | 'data';
}

export interface Comment {
  id: string;
  name: string;
  handle?: string;
  avatarSeed: string;
  message: string;
  timestamp: string;
  approved?: boolean;
}

export interface TamagotchiStats {
  happiness: number; // 0 - 100
  hunger: number;    // 0 - 100 (100 = full)
  energy: number;    // 0 - 100
  level: number;
  lastFed: number;
  lastPlayed: number;
  lastSlept: number;
  isSleeping: boolean;
  mood: 'happy' | 'ecstatic' | 'sleepy' | 'hungry' | 'playful';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
}
