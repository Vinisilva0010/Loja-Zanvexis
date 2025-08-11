import { Product } from '@/types';
import { clsx, type ClassValue } from 'clsx';

// Utility function to combine classes (similar to clsx)
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// Format currency to Brazilian Real
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

// Format rating to display with stars
export function formatRating(rating: number): string {
  return '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating));
}

// Calculate discount percentage
export function calculateDiscount(originalPrice: number, currentPrice: number): number {
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

// Filter products based on search term
export function filterProducts(products: Product[], searchTerm: string): Product[] {
  if (!searchTerm) return products;
  
  const term = searchTerm.toLowerCase();
  return products.filter(product =>
    product.name.toLowerCase().includes(term) ||
    product.description.toLowerCase().includes(term) ||
    product.category.toLowerCase().includes(term)
  );
}

// Sort products by different criteria
export function sortProducts(products: Product[], sortBy: string): Product[] {
  const sortedProducts = [...products];
  
  switch (sortBy) {
    case 'price-low':
      return sortedProducts.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sortedProducts.sort((a, b) => b.price - a.price);
    case 'rating':
      return sortedProducts.sort((a, b) => b.rating - a.rating);
    case 'name':
      return sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
    case 'newest':
      return sortedProducts.sort((a, b) => b.id - a.id);
    default:
      return sortedProducts;
  }
}

// Get unique categories from products
export function getCategories(products: Product[]): string[] {
  const categories = products.map(product => product.category);
  return Array.from(new Set(categories));
}

// Format category name for display
export function formatCategoryName(category: string): string {
  const categoryNames: Record<string, string> = {
    smartphones: 'Smartphones',
    laptops: 'Laptops',
    gaming: 'Gaming',
    audio: 'Áudio',
    tablets: 'Tablets',
    hardware: 'Hardware',
    wearables: 'Wearables',
  };
  
  return categoryNames[category] || category;
}

// Generate random ID for mock data
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

// Debounce function for search
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Check if product is on sale
export function isOnSale(product: Product): boolean {
  return product.originalPrice !== undefined && product.originalPrice > product.price;
}

// Get discount amount
export function getDiscountAmount(product: Product): number {
  if (!product.originalPrice) return 0;
  return product.originalPrice - product.price;
}

// Validate email format
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Generate star rating display
export function getStarRating(rating: number): { full: number; half: boolean; empty: number } {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  
  return { full, half, empty };
}

// Local storage helpers
export const storage = {
  set: (key: string, value: any) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(value));
    }
  },
  get: (key: string) => {
    if (typeof window !== 'undefined') {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    }
    return null;
  },
  remove: (key: string) => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(key);
    }
  },
  clear: () => {
    if (typeof window !== 'undefined') {
      localStorage.clear();
    }
  },
};

