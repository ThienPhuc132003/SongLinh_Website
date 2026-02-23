// ===== Domain Types =====

export interface Solution {
  id: number;
  slug: string;
  title: string;
  description: string;
  content_md: string;
  thumbnail: string;
  icon: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  images?: SolutionImage[];
}

export interface SolutionImage {
  id: number;
  solution_id: number;
  url: string;
  alt: string;
  sort_order: number;
}

export interface ProductCategory {
  id: number;
  slug: string;
  name: string;
  description: string;
  thumbnail: string;
  sort_order: number;
  is_active: boolean;
  product_count?: number;
}

export interface Product {
  id: number;
  category_id: number;
  slug: string;
  name: string;
  description: string;
  content_md: string;
  thumbnail: string;
  specs: Record<string, string>;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
  category?: ProductCategory;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  content_md: string;
  thumbnail: string;
  client: string;
  location: string;
  year: number;
  solutions: string[];
  is_featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
  images?: ProjectImage[];
}

export interface ProjectImage {
  id: number;
  project_id: number;
  url: string;
  alt: string;
  sort_order: number;
}

export interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content_md: string;
  thumbnail: string;
  author: string;
  tags: string[];
  is_published: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
}

export interface GalleryAlbum {
  id: number;
  slug: string;
  title: string;
  description: string;
  cover_image: string;
  sort_order: number;
  image_count?: number;
}

export interface GalleryImage {
  id: number;
  album_id: number;
  url: string;
  alt: string;
  sort_order: number;
}

export interface Partner {
  id: number;
  name: string;
  logo: string;
  website: string;
  sort_order: number;
  is_active: boolean;
}

export interface Contact {
  id: number;
  company_name: string;
  contact_person: string;
  email: string;
  phone: string;
  address: string;
  message: string;
  status: ContactStatus;
  created_at: string;
}

export type ContactStatus = "new" | "read" | "replied" | "archived";

export interface SiteConfig {
  key: string;
  value: string;
  updated_at: string;
}

// ===== API Types =====

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}

export interface ContactForm {
  company_name: string;
  contact_person: string;
  email: string;
  phone: string;
  address: string;
  message: string;
}

// ===== Component Props Types =====

export interface SEOProps {
  title: string;
  description?: string;
  image?: string;
  url?: string;
  type?: "website" | "article";
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}
