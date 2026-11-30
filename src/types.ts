export type ProjectDomain = 'Business & Enterprise' | 'Editorial & Interactive';

export type PreviewShowcaseLayout =
  | 'browser-companion'
  | 'monitor-stand'
  | 'editorial-spread'
  | 'mobile-showcase'
  | 'browser-layered';

export interface ProjectPreviewSpec {
  kind: 'screenshot';
  layout: PreviewShowcaseLayout;
  accentHex: string;
  imageSrc: string;
  imageWebp: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  mobileImageSrc: string;
  mobileImageWebp: string;
  mobileImageAlt: string;
  urlLabel: string;
  caption: string;
  supportsLiveEmbed: boolean;
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  domain: ProjectDomain;
  scope: string;
  summary: string;
  roleSummary: string;
  context: string;
  architectureNotes: string;
  highlights: string[];
  responsibilities: string[];
  stack: string[];
  preview: ProjectPreviewSpec;
  visibility: 'public' | 'private';
  repoUrl?: string;
  liveUrl?: string;
}

export interface ArchiveProject {
  id: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export interface CapabilityTechNode {
  id: string;
  name: string;
  detail: string;
  plainSummary: string;
  howApplied: string;
  connectsTo: string[];
  usedIn?: { label: string; targetId: string }[];
}

export interface CapabilityGroup {
  id: 'frontend' | 'backend' | 'devops' | 'business' | 'ai-engineering';
  step: string;
  title: string;
  shortLabel: string;
  summary: string;
  items: CapabilityTechNode[];
}

export interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  practices: string[];
  artifactLabel: string;
  artifactLines: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  narrative: string;
  points: string[];
  stack: string[];
}

export interface PhilosophyPrinciple {
  numeral: string;
  title: string;
  statement: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  standing?: string;
  coursework: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  topics: string[];
}
