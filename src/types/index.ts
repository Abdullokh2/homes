export interface User {
  id: string;
  username: string;
  email: string;
  role: 'tenant' | 'landlord';
  avatar?: string;
  rating?: number;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  type: 'apartment' | 'dorm' | 'house' | 'cottage' | 'land';
  size: 'small' | 'medium' | 'large';
  status: 'available' | 'rented';
  images: string[];
  features: string[];
  ownerId: string;
  ownerName: string;
  ownerAvatar?: string;
  ownerRating?: number;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  propertyId?: string;
}

export interface AppState {
  user: User | null;
  theme: 'light' | 'dark' | 'neon';
  properties: Property[];
  favorites: string[];
  recentlyViewed: string[];
  messages: Message[];
  searchQuery: string;
  filters: {
    type: string[];
    priceRange: [number, number];
    size: string[];
    availability: boolean | null;
    sortBy: 'newest' | 'cheapest' | 'expensive';
  };
  isLoading: boolean;
}