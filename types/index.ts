export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "kaggle" | "email" | "phone" | "twitter";
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
  gradient: string;
}

export interface TimelineItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  description?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  points: string[];
  certificateUrl?: string;
}

export type ProjectCategory =
  | "All"
  | "Machine Learning"
  | "GenAI"
  | "NLP"
  | "Data Science"
  | "Deep Learning";

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  categories: ProjectCategory[];
  githubUrl?: string;
  demoUrl?: string;
  gradient: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}
