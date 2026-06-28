export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  gradient: string;
}

export interface Skill {
  name: string;
  level: number;
  color: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  challenge: string;
  strategy: string;
  execution: string;
  results: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  color: string;
  size?: "sm" | "md" | "lg";
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  color: string;
}
