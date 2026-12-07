/**
 * GLOWORA MULTI-BRAND BEAUTY MARKETPLACE
 * Core TypeScript Domain Types & Interfaces
 */

export type SkinType = 'Dry' | 'Oily' | 'Combination' | 'Sensitive' | 'Normal';

export type SkinConcern = 
  | 'Acne & Blemishes'
  | 'Dryness & Dehydration'
  | 'Pigmentation & Dark Spots'
  | 'Uneven Tone'
  | 'Dullness'
  | 'Sensitive & Redness'
  | 'Fine Lines & Wrinkles';

export interface ClinicalActive {
  name: string;
  percentage?: string;
  benefit: string;
}

export interface Brand {
  id: string;
  name: string;
  country: string;
  tagline: string;
  heroImage: string;
  logo: string;
  description: string;
  founderStory: string;
  productCount: number;
  certifications: string[];
}

export interface Product {
  id: string;
  brandId: string;
  brandName: string;
  name: string;
  subtitle: string;
  category: 'Cleansers' | 'Serums' | 'Moisturizers' | 'Sunscreens' | 'Toners' | 'Eye Care' | 'Lip Care' | 'Face Masks';
  price: number;
  originalPrice?: number;
  discount?: string;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  concerns: SkinConcern[];
  skinTypes: SkinType[];
  keyActives: ClinicalActive[];
  howToUse: string;
  fullIngredients: string[];
  phLevel?: string;
  volume: string;
  inStock: boolean;
  collection?: string[];
  isBestseller?: boolean;
  isEditorPick?: boolean;
  isNew?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  skinType: SkinType;
  skinConcerns: SkinConcern[];
  barrierScore: number;
  routineStreakDays: number;
  climateZone: string;
  loyaltyPoints: number;
}

export interface RoutineStepItem {
  id: string;
  stepName: string;
  category: string;
  recommendedTime: string;
  product?: Product;
  notes?: string;
  completed?: boolean;
}

export interface CompatibilityCheck {
  actives: string[];
  isCompatible: boolean;
  status: 'safe' | 'caution' | 'conflict';
  explanation: string;
  suggestedUsage: string;
}

export interface Review {
  id: string;
  userName: string;
  verifiedBuyer: boolean;
  rating: number;
  title: string;
  comment: string;
  productName: string;
  brandName: string;
  date: string;
  skinType: SkinType;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Derm Science' | 'Layering Guides' | 'K-Beauty Rituals' | 'Ingredient Spotlight';
  readTime: string;
  publishedDate: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  summary: string;
  coverImage: string;
  contentMarkdown?: string;
}
