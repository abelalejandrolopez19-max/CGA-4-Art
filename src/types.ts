export interface Booking {
  id: string;
  name: string;
  contact: string;
  instagram?: string;
  style: string;
  size: string;
  sessionType?: string;
  inkPalette?: string;
  placement: string;
  idea: string;
  preferredDate: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export type StyleCategory = 'ALL' | 'TRADITIONAL' | 'BLACKWORK' | 'MINIMALIST';

export interface PortfolioItem {
  id: string;
  title: string;
  category: StyleCategory;
  session: string;
  image: string;
  alt: string;
  description: string;
}

