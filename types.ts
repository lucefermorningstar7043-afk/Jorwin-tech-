
export interface JobOpening {
  id: string;
  title: string;
  department: string;
  description: string[];
  requirements: string[];
}

export interface ConsultationFormData {
  name: string;
  phone: string;
  email: string;
  requirement: string;
  budget: string;
}

export interface CareerFormData {
  fullName: string;
  phone: string;
  email: string;
  position: string;
  experience: string;
  resume: File | null;
}

export enum Page {
  Home = 'home',
  Services = 'services',
  About = 'about',
  Careers = 'careers',
  Contact = 'contact',
  Privacy = 'privacy',
  Terms = 'terms',
  Cookie = 'cookie',
  Disclaimer = 'disclaimer'
}
