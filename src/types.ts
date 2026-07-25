export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fullDescription: string;
  techStack: string[];
  features: string[];
  category: 'AI / ML' | 'Full Stack' | 'Cloud & Research';
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  image: string;
  metrics?: { label: string; value: string }[];
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: {
    name: string;
    level: number; // 0-100
    icon?: string;
    description?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  description: string;
  focusedOn: string[];
  highlights: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  credentialUrl?: string;
  badgeColor: string;
}

export interface StatItem {
  label: string;
  value: string;
  sublabel?: string;
  iconName: string;
}

export interface WorkingOnItem {
  title: string;
  description: string;
  icon: string;
  status: string;
}
