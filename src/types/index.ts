export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  metrics: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface SkillItem {
  name: string;
  level: number;
  category: 'core' | 'graphics' | 'backend' | 'ai';
}

export interface NavigationState {
  activeSection: string;
  isMenuOpen: boolean;
  soundEnabled: boolean;
}
