'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { Product } from '@/types';
import { formatCurrency, calculateDiscount, getStarRating } from '@/utils';
import { useApp, useAppActions } from '@/contexts/AppContext';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Card } from './ui/Card';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { state } = useApp();
  const { addToCart, addToFavorites, removeFromFavorites } = useAppActions();
  
  const isFavorite = state.favorites.includes(product.id);
  const isInCart = state.cart.items.some(item => item.product.id === product.id);
  const discount = product.originalPrice ? calculateDiscount(product.originalPrice, product.price) : 0;
  const { full, half, empty } = getStarRating(product.rating);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isFavorite) {
      removeFromFavorites(product.id);
    } else {
      addToFavorites(product.id);
    }
  };

  return (
    <Card className="group overflow-hidden">
      <Link href={`/produto/${product.id}`}>
        <div className="relative">
          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-900">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
            />
            
            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col space-y-2">
              {!product.inStock && (
                <Badge variant="error">Esgotado</Badge>
              )}
              {discount > 0 && (
                <Badge variant="success">-{discount}%</Badge>
              )}
              {product.featured && (
                <Badge variant="info">Destaque</Badge>
              )}
            </div>

            {/* Favorite Button */}
            <button
              onClick={handleToggleFavorite}
              className="absolute top-3 right-3 p-2 bg-dark-card/80 backdrop-blur-sm border border-dark-border rounded-full transition-all duration-300 hover:bg-dark-card hover:scale-110"
            >
              <Heart 
                size={16} 
                className={`transition-colors ${
                  isFavorite ? 'text-red-500 fill-red-500' : 'text-dark-muted hover:text-red-500'
                }`}
              />
            </button>
          </div>

          {/* Product Info */}
          <div className="p-4 space-y-3">
            {/* Rating */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                {Array.from({ length: full }, (_, i) => (
                  <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
                {half && <Star size={14} className="text-yellow-400 fill-yellow-400/50" />}
                {Array.from({ length: empty }, (_, i) => (
                  <Star key={i} size={14} className="text-gray-600" />
                ))}
              </div>
              <span className="text-xs text-dark-muted">({product.reviews})</span>
            </div>

            {/* Product Name */}
            <h3 className="font-semibold text-dark-text line-clamp-2 group-hover:text-neon-purple transition-colors">
              {product.name}
            </h3>

            {/* Price */}
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold text-neon-green">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-dark-muted line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Add to Cart Button */}
            <Button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="w-full"
              size="sm"
            >
              <ShoppingCart size={16} className="mr-2" />
              {isInCart ? 'No Carrinho' : 'Adicionar'}
            </Button>
          </div>
        </div>
      </Link>
    </Card>
  );
};

