export interface Project {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  size?: string; // Layout size for the grid

  // New fields for the Detail Modal (mimicking WordPress ACF fields)
  location?: string;
  year?: string;
  description?: string;
  challenge?: string;
  solution?: string;
  gallery?: string[]; // Array of additional image URLs
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  location?: string;
}

export interface NavItem {
  label: string;
  href: string;
  view?: ViewName; // Optional mapping to a specific view
}

export interface HeroSlide {
  id: number;
  name: string;
  url: string;
  alt: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  quote: string;
  imageUrl: string;
}

// ROUTING TYPES
export type ViewName = 'home' | 'strategy' | 'design' | 'construct' | 'projects' | 'about' | 'contact';