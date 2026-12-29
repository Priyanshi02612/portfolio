export type ProjectCategory =
  | 'All'
  | 'Professional'
  | 'Full-Stack'
  | 'Extension & UI';

export type ProjectOriginType =
  | 'Professional Production'
  | 'Full-Stack Project'
  | 'Internship Project';

export type ProjectVisualKind =
  | 'madchef'
  | 'purchr'
  | 'udyogbill'
  | 'dinebuddy'
  | 'pragatidesk'
  | 'zeecare'
  | 'swiftcart'
  | 'cashflowcanvas';

export type ProjectPastelTheme =
  | 'lavender'
  | 'yellow'
  | 'lime'
  | 'coral'
  | 'mint'
  | 'sky'
  | 'peach'
  | 'butter';

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  keyFeatures: string[];
  technicalImplementation: string[];
  specificContributions: string[];
  challengesAndSolutions: ProjectChallenge[];
  learnings: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  category: Exclude<ProjectCategory, 'All'>;
  projectType: ProjectOriginType;
  featured: boolean;
  role: string;
  description: string;
  highlights?: string[];
  tech: string[];
  demoUrl?: string;
  githubUrl?: string;
  screenshotUrl?: string;
  visualKind: ProjectVisualKind;
  pastelTheme: ProjectPastelTheme;
  caseStudy: ProjectCaseStudy;
}

export interface ExperienceKeyProject {
  title: string;
  subtitle: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  employmentType: string;
  location: string;
  summary: string;
  dotColor: string;
  technologies: string[];
  responsibilities: string[];
  contributions: string[];
  achievements: string[];
  keyProjects: ExperienceKeyProject[];
}

export interface SkillCategory {
  id: string;
  title: string;
  accentColor: string;
  items: string[];
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  pastelColor: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  graduationYear: string;
}
