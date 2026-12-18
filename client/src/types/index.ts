export type SkillLevel = 'foundational' | 'working' | 'strong';
export type ProjectStatus = 'draft' | 'published' | 'in_development';

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  is_featured: boolean;
  live_url: string | null;
  repo_url: string | null;
  image_url: string | null;
  category_name?: string;
}

export interface Skill {
  id: string;
  name: string;
  level: SkillLevel;
  category_name?: string;
}

export interface SkillCategory {
  id: number;
  name: string;
  skills: Skill[];
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  start_date: string;
  end_date: string | null;
  description: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  qualification: string;
  institution: string;
  period: string;
  details: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string | null;
  issued_date: string | null;
  image_url: string | null;
  file_url: string | null;
}

export interface Award {
  id: string;
  title: string;
  description: string;
  awarded_date: string | null;
  image_url: string | null;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: string;
  image_url: string;
  is_featured: boolean;
  is_placeholder: boolean;
}

export interface SiteSettings {
  headline: string;
  intro: string;
  profile_photo_url: string | null;
  email: string;
  linkedin_url: string | null;
  github_url: string | null;
  stc_url: string | null;
  location: string | null;
  cv_url: string | null;
  availability_status: 'unknown' | 'available' | 'unavailable';
}
