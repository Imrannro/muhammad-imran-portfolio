export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  details: string[];
  stack: string[];
  imageWebp: string;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface OpenSourceRepo {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export interface TechnologyEntry {
  name: string;
  meta: string;
  featured?: boolean;
}

export interface TechnologyGroup {
  id: string;
  label: string;
  description: string;
  items: string[];
  entries: TechnologyEntry[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  points: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  standing?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
}
