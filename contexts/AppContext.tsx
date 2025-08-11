'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AppState, CartItem, Product, User } from '@/types';

// Initial state
const initialState: AppState = {
  cart: {
    items: [],
    total: 0,
    itemCount: 0,
  },
  auth: {
    user: null,
    isAuthenticated: false,
  },
  favorites: [],
};

// Action types
type AppAction =
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'REMOVE_FROM_CART'; payload: number }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { id: number; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'ADD_TO_FAVORITES'; payload: number }
  | { type: 'REMOVE_FROM_FAVORITES'; payload: number }
  | { type: 'LOAD_STATE'; payload: Partial<AppState> };

// Reducer
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = state.cart.items.find(item => item.product.id === action.payload.id);
      
      if (existingItem) {
        const updatedItems = state.cart.items.map(item =>
          item.product.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        const total = updatedItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        const itemCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0);
        
        return {
          ...state,
          cart: { items: updatedItems, total, itemCount },
        };
      } else {
        const newItem: CartItem = {
          id: Date.now(),
          product: action.payload,
          quantity: 1,
        };
        const updatedItems = [...state.cart.items, newItem];
        const total = updatedItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        const itemCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0);
        
        return {
          ...state,
          cart: { items: updatedItems, total, itemCount },
        };
      }
    }
    
    case 'REMOVE_FROM_CART': {
      const updatedItems = state.cart.items.filter(item => item.id !== action.payload);
      const total = updatedItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      const itemCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0);
      
      return {
        ...state,
        cart: { items: updatedItems, total, itemCount },
      };
    }
    
    case 'UPDATE_CART_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return appReducer(state, { type: 'REMOVE_FROM_CART', payload: action.payload.id });
      }
      
      const updatedItems = state.cart.items.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      );
      const total = updatedItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      const itemCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0);
      
      return {
        ...state,
        cart: { items: updatedItems, total, itemCount },
      };
    }
    
    case 'CLEAR_CART':
      return {
        ...state,
        cart: { items: [], total: 0, itemCount: 0 },
      };
    
    case 'LOGIN':
      return {
        ...state,
        auth: { user: action.payload, isAuthenticated: true },
      };
    
    case 'LOGOUT':
      return {
        ...state,
        auth: { user: null, isAuthenticated: false },
      };
    
    case 'ADD_TO_FAVORITES':
      return {
        ...state,
        favorites: [...state.favorites, action.payload],
      };
    
    case 'REMOVE_FROM_FAVORITES':
      return {
        ...state,
        favorites: state.favorites.filter(id => id !== action.payload),
      };
    
    case 'LOAD_STATE':
      return {
        ...state,
        ...action.payload,
      };
    
    default:
      return state;
  }
};

// Context
const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

// Provider
export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load state from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedState = localStorage.getItem('zanvexis-app-state');
      if (savedState) {
        try {
          const parsedState = JSON.parse(savedState);
          dispatch({ type: 'LOAD_STATE', payload: parsedState });
        } catch (error) {
          console.error('Error loading saved state:', error);
        }
      }
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('zanvexis-app-state', JSON.stringify(state));
      } catch (error) {
        console.warn('Failed to save state to localStorage:', error);
      }
    }
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// Hook
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

// Action creators
export const useAppActions = () => {
  const { dispatch } = useApp();

  return {
    addToCart: (product: Product) => dispatch({ type: 'ADD_TO_CART', payload: product }),
    removeFromCart: (id: number) => dispatch({ type: 'REMOVE_FROM_CART', payload: id }),
    updateCartQuantity: (id: number, quantity: number) => 
      dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { id, quantity } }),
    clearCart: () => dispatch({ type: 'CLEAR_CART' }),
    login: (user: User) => dispatch({ type: 'LOGIN', payload: user }),
    logout: () => dispatch({ type: 'LOGOUT' }),
    addToFavorites: (productId: number) => dispatch({ type: 'ADD_TO_FAVORITES', payload: productId }),
    removeFromFavorites: (productId: number) => dispatch({ type: 'REMOVE_FROM_FAVORITES', payload: productId }),
  };
};

