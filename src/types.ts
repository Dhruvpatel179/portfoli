export interface Skill {
  name: string;
  category: string;
  iconName: string; // lucide icon name or devicon
  level?: number; // proficiency
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  date: string;
  iconType: "trophy" | "award" | "certificate" | "star";
}

export interface PortfolioData {
  name: string;
  titleRoles: string[];
  tagline: string;
  aboutText: string;
  education: string;
  aboutStats: { label: string; value: string }[];
  skills: Skill[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  email: string;
  github: string;
  linkedin: string;
  resumeUrl?: string;
}
