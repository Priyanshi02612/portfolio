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
  caseStudy: ProjectCaseStudy;
}

export type EngagementType =
  | 'Project-Based Collaboration'
  | 'Full-Time'
  | 'Internship';

export interface ExperienceAssociatedProject {
  title: string;
  subtitle: string;
  highlights?: string[];
}

export interface ExperienceRoleEntry {
  id: string;
  position: string;
  engagementType: EngagementType;
  startDate: string;
  endDate: string;
  periodDisplay: string;
  durationOverride?: string;
  isCurrent?: boolean;
  statusLabel?: string;
  description?: string;
  responsibilities: string[];
  technologies: string[];
  associatedProjects: ExperienceAssociatedProject[];
}

export interface CompanyExperience {
  id: string;
  companyName: string;
  companyLogo?: string;
  companyInitials: string;
  companyWebsite: string;
  location?: string;
  overallStartDate: string;
  overallEndDate: string;
  overallPeriodDisplay?: string;
  totalDurationOverride?: string;
  isCurrent?: boolean;
  statusLabel?: string;
  roles: ExperienceRoleEntry[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  logoUrl?: string;
  period: string;
  startDate?: string;
  isCurrent?: boolean;
  statusLabel?: string;
  employmentType: string;
  location?: string;
  summary: string;
  technologies: string[];
  responsibilities: string[];
  contributions: string[];
  achievements: string[];
  keyProjects: ExperienceAssociatedProject[];
}

export interface SkillItem {
  name: string;
  tooltip: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  graduationYear: string;
  description: string;
}
