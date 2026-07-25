export type MenuItemCategory = 'all' | 'tea' | 'coffee' | 'cold' | 'snacks';

export interface MenuItem {
  id: string;
  name: string;
  teluguName?: string;
  category: 'tea' | 'coffee' | 'cold' | 'snacks';
  price: number;
  description: string;
  image: string;
  isPopular?: boolean;
  isVeg?: boolean;
  containsEgg?: boolean;
  spicyLevel?: number; // 0 to 3
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  avatar?: string;
  favoriteItem?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'tea' | 'coffee' | 'snacks' | 'vibe';
  image: string;
  caption: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
