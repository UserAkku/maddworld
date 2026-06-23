export type ServiceCategory = 'video' | 'graphics' | 'photography';

export interface Service {
  id: string;
  category: ServiceCategory;
  title: string;
  description: string;
  items: string[];
}

export type PortfolioCategory =
  | 'all'
  | 'edtech'
  | 'finance'
  | 'healthcare'
  | 'fashion'
  | 'food'
  | 'real-estate'
  | 'lifestyle';

export type VideoFormat = 'short-form' | 'long-form';

export interface PortfolioImage {
  id: string;
  title: string;
  category: PortfolioCategory;
  imageUrl: string;
  serviceType: 'graphics' | 'photography';
  tags: string[];
}

export interface PortfolioVideo {
  id: string;
  title: string;
  category: PortfolioCategory;
  thumbnailUrl: string;
  videoUrl: string;
  format: VideoFormat;
  duration?: string;
  tags: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
}
