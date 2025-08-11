export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  featured: boolean;
  specifications: Record<string, string | undefined>;
}

export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface FilterOptions {
  category: string;
  priceRange: [number, number];
  minRating: number;
  inStock: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
}

export interface AppState {
  cart: CartState;
  auth: AuthState;
  favorites: number[];
}

