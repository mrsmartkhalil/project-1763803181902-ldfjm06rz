export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  description: string;
  category: string;
  outcome: string;
  date: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  workingHours: string;
}

export interface SiteContent {
  hero: {
    title: string;
    subtitle: string;
    description: string;
  };
  about: {
    title: string;
    bio: string;
    experience: string;
    education: string[];
    certifications: string[];
  };
  services: Service[];
  caseStudies: CaseStudy[];
  testimonials: Testimonial[];
  contact: ContactInfo;
}
