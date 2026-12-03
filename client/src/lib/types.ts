// Project Types
export type ProjectDiscipline = 'Design' | 'Development';

export interface Project {
  _id?: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  challenge: string;
  solution: string;
  technologies: string[];
  disciplines?: ProjectDiscipline[];
  showcaseDisciplines?: ProjectDiscipline[];
  image: string;
  images: string[];
  projectUrl?: string;
  featured: boolean;
  order: number;
}

// Service Types
export interface Service {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: string;
}

// Enquiry Types
export interface EnquiryFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  projectType: string;
  budget: string;
  description: string;
}

export interface Enquiry {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  projectType: string;
  budget: string;
  description: string;
  status: 'new' | 'contacted' | 'in-progress' | 'closed';
  createdAt: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: Array<{ field: string; message: string }>;
}

// Process Step
export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

// Founder
export interface Founder {
  name: string;
  role: string;
  bio: string;
  image?: string;
  portfolioUrl?: string;
}

export interface DesignShowcaseItem {
  id: string;
  name: string;
  description: string;
  image: string;
}
