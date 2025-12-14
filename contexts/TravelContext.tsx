import React, { createContext, useContext, useState, useEffect, ReactNode, PropsWithChildren } from 'react';
import { UserProfile, FilterState, TravelPackage } from '../types';
import { PACKAGES } from '../constants';
import { onAuthChange } from '../services/authService';
import { getAllPackages } from '../services/packageService';
import type { User as FirebaseUser } from 'firebase/auth';

interface TravelContextType {
  user: UserProfile;
  login: () => void;
  logout: () => void;
  toggleWishlist: (packageId: string) => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  filteredPackages: TravelPackage[];
  resetFilters: () => void;
  packages: TravelPackage[];  // All packages from Firestore
  packagesLoading: boolean;   // Loading state
  language: 'en' | 'hi';
  setLanguage: React.Dispatch<React.SetStateAction<'en' | 'hi'>>;
}

const defaultFilters: FilterState = {
  search: '',
  regions: [],
  categories: [],
  priceRange: [0, 100000],
  duration: 'all',
  sortBy: 'relevance',
};

const TravelContext = createContext<TravelContextType | undefined>(undefined);

export const TravelProvider = ({ children }: PropsWithChildren<{}>) => {
  // Packages state - try Firestore first, fallback to constants
  const [packages, setPackages] = useState<TravelPackage[]>(PACKAGES);
  const [loadingPackages, setLoadingPackages] = useState(true);
  const [language, setLanguage] = useState<'en' | 'hi'>('en');

  // Auth & Wishlist State
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('nomad_user');
      return saved ? JSON.parse(saved) : {
        name: 'Guest',
        email: '',
        isAuthenticated: false,
        wishlist: []
      };
    } catch (e) {
      console.warn('LocalStorage access failed:', e);
      return { name: 'Guest', email: '', isAuthenticated: false, wishlist: [] };
    }
  });

  // Filter State
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  // Load packages from Firestore on mount
  useEffect(() => {
    const loadPackages = async () => {
      try {
        const firestorePackages = await getAllPackages();
        if (firestorePackages.length > 0) {
          setPackages(firestorePackages);
        }
      } catch (error) {
        console.warn('Failed to load packages from Firestore, using local constants:', error);
      } finally {
        setLoadingPackages(false);
      }
    };
    loadPackages();
  }, []);


  // Firebase Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthChange(async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        // Save user to Firestore for admin panel
        try {
          const { db } = await import('../config/firebase');
          const { doc, setDoc } = await import('firebase/firestore');

          await setDoc(doc(db, 'users', firebaseUser.uid), {
            uid: firebaseUser.uid,
            displayName: firebaseUser.displayName || 'User',
            email: firebaseUser.email || '',
            photoURL: firebaseUser.photoURL || '',
            provider: firebaseUser.providerData[0]?.providerId || 'unknown',
            createdAt: firebaseUser.metadata.creationTime || new Date().toISOString(),
            lastLoginAt: new Date().toISOString(),
          }, { merge: true });
        } catch (error) {
          console.warn('Failed to sync user to Firestore:', error);
        }

        setUser({
          name: firebaseUser.displayName || 'User',
          email: firebaseUser.email || '',
          isAuthenticated: true,
          wishlist: user.wishlist || []
        });
      } else {
        setUser({
          name: 'Guest',
          email: '',
          isAuthenticated: false,
          wishlist: []
        });
      }
    });

    return () => unsubscribe();
  }, []);

  // Sync User to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('nomad_user', JSON.stringify(user));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  }, [user]);

  const login = () => {
    // This will be handled by Firebase auth in Header component
    // Just update local state for now
    setUser({ ...user, name: 'User', isAuthenticated: true });
  };

  const logout = async () => {
    try {
      const { signOut } = await import('../services/authService');
      await signOut();
      setUser({ name: 'Guest', email: '', isAuthenticated: false, wishlist: [] });
    } catch (error) {
      console.error('Logout error:', error);
      setUser({ name: 'Guest', email: '', isAuthenticated: false, wishlist: [] });
    }
  };

  const toggleWishlist = (packageId: string) => {
    if (!user.isAuthenticated) {
      // Prompt logic handled in UI, but here we can just mock save for demo if needed
      // For strict requirement: "If not authenticated, show mock sign-in modal" - UI handles this check
      return;
    }
    setUser(prev => {
      const isSaved = prev.wishlist.includes(packageId);
      return {
        ...prev,
        wishlist: isSaved
          ? prev.wishlist.filter(id => id !== packageId)
          : [...prev.wishlist, packageId]
      };
    });
  };

  const resetFilters = () => setFilters(defaultFilters);

  // Filtering Logic
  const filteredPackages = packages.filter(pkg => {
    // Search
    if (filters.search && !pkg.title.toLowerCase().includes(filters.search.toLowerCase()) && !pkg.region.toLowerCase().includes(filters.search.toLowerCase())) return false;

    // Region
    if (filters.regions.length > 0 && !filters.regions.includes(pkg.region)) return false;

    // Category
    if (filters.categories.length > 0 && !filters.categories.includes(pkg.category)) return false;

    // Price
    if (pkg.priceBase < filters.priceRange[0] || pkg.priceBase > filters.priceRange[1]) return false;

    // Duration
    if (filters.duration === 'short' && pkg.durationDays > 3) return false;
    if (filters.duration === 'medium' && (pkg.durationDays < 4 || pkg.durationDays > 7)) return false;
    if (filters.duration === 'long' && pkg.durationDays < 8) return false;

    return true;
  }).sort((a, b) => {
    switch (filters.sortBy) {
      case 'priceLowHigh': return a.priceBase - b.priceBase;
      case 'priceHighLow': return b.priceBase - a.priceBase;
      case 'popularity': return b.reviewsCount - a.reviewsCount;
      case 'newest': return parseInt(b.id.split('_')[1]) - parseInt(a.id.split('_')[1]);
      default: return 0;
    }
  });

  return (
    <TravelContext.Provider value={{ user, login, logout, toggleWishlist, filters, setFilters, filteredPackages, resetFilters, packages, packagesLoading: loadingPackages, language, setLanguage }}>
      {children}
    </TravelContext.Provider>
  );
};

export const useTravel = () => {
  const context = useContext(TravelContext);
  if (!context) throw new Error('useTravel must be used within TravelProvider');
  return context;
};