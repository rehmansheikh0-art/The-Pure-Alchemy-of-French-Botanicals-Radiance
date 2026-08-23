export type ProductCategory = 'All' | 'Face Care' | 'Serums' | 'Moisturizers' | 'Cleansers';

export type SkinType = 'All Skin Types' | 'Dry & Sensitive' | 'Combination to Oily' | 'Mature & Dull';

export interface Ingredient {
  name: string;
  source: string;
  benefit: string;
}

export interface Product {
  id: string;
  name: string;
  frenchTitle: string;
  category: 'Face Care' | 'Serums' | 'Moisturizers' | 'Cleansers';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  hoverImage: string;
  galleryImages: string[];
  badge?: 'Bestseller' | 'New' | 'Award Winner' | 'Organic Alchemy' | 'Limited Edition';
  shortDescription: string;
  fullDescription: string;
  ritualStep: string;
  skinType: SkinType;
  texture: string;
  volume: string;
  sizes: { label: string; volume: string; priceMultiplier: number }[];
  keyBenefits: string[];
  ingredients: Ingredient[];
  fullIngredientsList: string;
  howToUse: string;
  clinicalResults: { metric: string; description: string }[];
  isFeatured?: boolean;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  calculatedPrice: number;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export interface Review {
  id: string;
  productId: string;
  productName: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedBuyer: boolean;
  skinType?: string;
  helpfulCount: number;
}

export type ToastType = 'success' | 'info' | 'cart' | 'wishlist';

export interface ToastMessage {
  id: string;
  type: ToastType;
  title: string;
  message: string;
  image?: string;
}

export type Currency = 'USD' | 'EUR' | 'GBP' | 'JPY';

export interface CurrencyConfig {
  symbol: string;
  rate: number; // relative to USD
  prefix: boolean;
}
