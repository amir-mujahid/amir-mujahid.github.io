export type GroupSlug =
  | 'design-thinking'
  | 'industry-talk'
  | 'lifecycle-video'
  | 'case-studies';

export interface MediaItem {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  aspect?: 'landscape' | 'portrait' | 'wide';
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'live' | 'docs' | 'repo' | 'video' | 'post';
}

export interface ExternalProject {
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  shortName: string;
  creditName: string;
  madeBy: 'solo' | 'pair' | 'team';
  blurb: string;
  area: string;
  problemLine: string;
  answerLine: string;
  domain: string;
  tagline: string;
  period: string;
  role: string;
  collaborator?: { name: string; url: string };
  summary: string;
  problem: string;
  architecture: string[];
  highlights: string[];
  techStack: string[];
  metrics?: { label: string; value: string }[];
  links: ProjectLink[];
  media: MediaItem[];
  confidentialityNote?: string;
}

export interface ArtifactGroup {
  slug: GroupSlug;
  title: string;
  shortTitle: string;
  category:
    | 'Design Thinking & Prototype'
    | 'Industry Engagement'
    | 'Lifecycle Engineering'
    | 'Case Studies & Engineering';
  description: string;
  badge: string;
  single?: boolean;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  subtitle?: string;
  period: string;
  startMonth: number;
  endMonth: number;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  qualification: string;
  period: string;
  highlight: string;
  notes?: string;
}

export interface AwardItem {
  result: string;
  event: string;
  detail: string;
  date: string;
}

export interface SkillGroup {
  label: string;
  skills: { name: string; usedIn: string[] }[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  issuedDate: string;
  credentialId: string;
  credentialUrl: string;
}

export interface Profile {
  name: string;
  fullName: string;
  role: string;
  location: string;
  tagline: string;
  courseCode: string;
  courseName: string;
  faculty: string;
  university: string;
  programme: string;
  semester: string;
  session: string;
  bio: string;
  aboutParagraphs: string[];
  avatarUrl: string;
  facultyLogoUrl: string;
  githubUrl: string;
  portfolioUrl?: string;
  linkedinUrl?: string;
  experiences: ExperienceItem[];
  education: EducationItem[];
  awards: AwardItem[];
  certifications: CertificationItem[];
  skillGroups: SkillGroup[];
  skillsNote: string;
}

export interface CourseTopicItem {
  number: string;
  title: string;
  summary: string;
  keyConcepts: string[];
  isBreak?: boolean;
  isUpcoming?: boolean;
  relatedWork?: string[];
}

export interface CourseThemeGroup {
  id: string;
  name: string;
  description: string;
  topics: CourseTopicItem[];
}

export interface ArtifactDeliverable {
  label: string;
  format?: string;
  url?: string;
}

export interface Artifact {
  group: GroupSlug;
  slug: string;
  order: number;
  itemLabel: string;
  title: string;
  shortName: string;
  madeBy: 'solo' | 'group';
  category:
    | 'Design Thinking & Prototype'
    | 'Industry Engagement'
    | 'Lifecycle Engineering'
    | 'Case Studies & Engineering';
  date: string;
  status: 'completed' | 'in-progress';
  summary: string;
  problemStatement: string;
  solutionOverview: string;
  myContribution: string;
  technologiesUsed: string[];
  deliverables: ArtifactDeliverable[];
  keyLessons: string[];
  media?: MediaItem[];
  embedVideoId?: string;
  host?: string;
  venue?: string;
  honestyNote?: string;
}

export interface ArtifactReflection {
  artifactGroup: GroupSlug;
  artifactSlug: string;
  lesson: string;
  contributionAndPurpose: string;
  learningAndApplication: string;
  challengeAndDecision: string;
  dataEngineeringConnection: string;
  nextImprovement: string;
}

export interface CourseSummary {
  title: string;
  overview: string;
  change: string;
  stages: string[];
  views: { name: string; text: string; covered: string[] }[];
  lessons: { title: string; text: string; caption: string; href: string; linkLabel: string }[];
  goals: { done: string; tools: string; next: string }[];
}

export interface SourcesData {
  title: string;
  overview: string;
  makers: {
    name: string;
    people: number;
    caption: string;
    partner?: { name: string; url: string };
    work: string[];
  }[];
  teamNote: string;
  aiHelp: { work: string; help: string }[];
  sourceGroups: {
    name: string;
    href: string;
    sources: { title: string; by: string; link?: string }[];
  }[];
  tools: { job: string; names: string }[];
}
