export type Language = 'en' | 'hi';

export interface ItineraryDay {
  day: number;
  title: string;
  desc: string;
}

export type Region = 'Kashmir' | 'Goa' | 'Ladakh' | 'Kerala' | 'Himachal' | 'Rajasthan' | 'Uttarakhand' | 'North East' | 'International';
export type Category = 'Adventure' | 'Family' | 'Honeymoon' | 'Budget' | 'Luxury' | 'Weekend' | 'Nature' | 'Spiritual';

export interface TravelPackage {
  id: string;
  title: string;
  region: Region;
  category: Category;
  shortDescription: string;
  longDescription: string;
  priceBase: number;
  durationDays: number;
  itinerary: ItineraryDay[];
  image: string; // Deterministic single image path
  gallery: string[]; // Array of gallery image URLs (5-8 images)
  tags: string[];
  rating: number;
  reviewsCount: number;
  amenities: string[];
}

export interface FilterState {
  search: string;
  regions: Region[];
  categories: Category[];
  priceRange: [number, number];
  duration: 'all' | 'short' | 'medium' | 'long'; // 1-3, 4-7, 8+
  sortBy: 'relevance' | 'priceLowHigh' | 'priceHighLow' | 'popularity' | 'newest';
}

export interface UserProfile {
  name: string;
  email: string;
  isAuthenticated: boolean;
  wishlist: string[]; // Array of package IDs
}

export interface AIRecommendation {
  destination: string;
  reason: string;
  suggestedActivities: string[];
}

export type BudgetRange = 'under-10k' | '10k-25k' | '25k-50k' | '50k-plus';
export type TravelPreference = 'Nature' | 'Adventure' | 'Beach' | 'Culture' | 'Food' | 'Wildlife' | 'Mountains' | 'Spiritual';
export type TravelType = 'Solo' | 'Couple' | 'Family' | 'Group';
export type DurationPreference = '1-3' | '4-7' | '8-plus';

export interface TravelPreferences {
  budget: BudgetRange | null;
  preferences: TravelPreference[];
  travelType: TravelType | null;
  duration: DurationPreference | null;
}