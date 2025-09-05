import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppState, User, Property } from '../types';
import { mockProperties } from '../data/mockData';

interface StoreActions {
  setUser: (user: User | null) => void;
  setTheme: (theme: 'light' | 'dark' | 'neon') => void;
  addToFavorites: (propertyId: string) => void;
  removeFromFavorites: (propertyId: string) => void;
  addToRecentlyViewed: (propertyId: string) => void;
  setSearchQuery: (query: string) => void;
  setFilters: (filters: Partial<AppState['filters']>) => void;
  setLoading: (loading: boolean) => void;
  addProperty: (property: Property) => void;
  updateProperty: (propertyId: string, updates: Partial<Property>) => void;
  deleteProperty: (propertyId: string) => void;
}

export const useStore = create<AppState & StoreActions>()(
  persist(
    (set, get) => ({
      user: null,
      theme: 'light',
      properties: mockProperties,
      favorites: [],
      recentlyViewed: [],
      messages: [],
      searchQuery: '',
      filters: {
        type: [],
        priceRange: [0, 2000],
        size: [],
        availability: null,
        sortBy: 'newest',
      },
      isLoading: true,

      setUser: (user) => set({ user }),
      setTheme: (theme) => set({ theme }),
      
      addToFavorites: (propertyId) =>
        set((state) => ({
          favorites: [...state.favorites, propertyId],
        })),
      
      removeFromFavorites: (propertyId) =>
        set((state) => ({
          favorites: state.favorites.filter((id) => id !== propertyId),
        })),
      
      addToRecentlyViewed: (propertyId) =>
        set((state) => ({
          recentlyViewed: [
            propertyId,
            ...state.recentlyViewed.filter((id) => id !== propertyId),
          ].slice(0, 10),
        })),
      
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
      setLoading: (isLoading) => set({ isLoading }),
      
      addProperty: (property) =>
        set((state) => ({
          properties: [property, ...state.properties],
        })),
      
      updateProperty: (propertyId, updates) =>
        set((state) => ({
          properties: state.properties.map((p) =>
            p.id === propertyId ? { ...p, ...updates } : p
          ),
        })),
      
      deleteProperty: (propertyId) =>
        set((state) => ({
          properties: state.properties.filter((p) => p.id !== propertyId),
        })),
    }),
    {
      name: 'housing-marketplace-storage',
      partialize: (state) => ({
        user: state.user,
        theme: state.theme,
        favorites: state.favorites,
        recentlyViewed: state.recentlyViewed,
      }),
    }
  )
);