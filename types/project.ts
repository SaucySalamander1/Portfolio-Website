export interface Project {
  title: string;

  category: string;
  role: string;

  description: string;

  tech: string[];

  features: string[];

  github: string;
  demo?: string;

  featured: boolean;
}