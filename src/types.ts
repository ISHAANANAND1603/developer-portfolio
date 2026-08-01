export type ProjectCategory = 'all' | 'fullstack' | 'ai' | 'frontend' | 'backend' | 'mobile';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fullDescription: string;
  category: ProjectCategory;
  tags: string[];
  imageUrl: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  metrics?: { label: string; value: string }[];
  keyFeatures?: string[];
  architecture?: string;
  status: 'Completed' | 'In Development' | 'Maintained';
}

export interface SkillCategory {
  name: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // 0 - 100
    experience: string;
    icon?: string;
    featured?: boolean;
  }[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyLogo?: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Contract' | 'Internship' | 'Open Source';
  description: string[];
  skills: string[];
  achievements?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarUrl: string;
  content: string;
  linkedinUrl?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  iconName?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  gpa?: string;
  coursework?: string[];
}

export interface PortfolioProfile {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  phone?: string;
  availability: string;
  isAvailableForHire: boolean;
  socialLinks: {
    github: string;
    linkedin: string;
    leetcode?: string;
    twitter?: string;
    email: string;
  };
  avatarUrl: string;
  resumeUrl: string;
  stats: {
    yearsExperience: string;
    projectsCompleted: string;
    contributions: string;
    satisfactionRate: string;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedQuestions?: string[];
}
