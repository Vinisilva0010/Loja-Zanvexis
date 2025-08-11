'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Plus, Minus, Trash2, Heart } from 'lucide-react';
import { CartItem as CartItemType } from '@/types';
import { formatCurrency } from '@/utils';
import { useApp, useAppActions } from '@/contexts/AppContext';
import { Button } from './ui/Button';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { state } = useApp();
  const { updateCartQuantity, removeFromCart, addToFavorites, removeFromFavorites } = useAppActions();
  
  const { product, quantity } = item;
  const isFavorite = state.favorites.includes(product.id);
  const itemTotal = product.price * quantity;

  const handleQuantityChange = (newQuantity: number) => {
    updateCartQuantity(item.id, newQuantity);
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  const handleToggleFavorite = () => {
    if (isFavorite) {
      removeFromFavorites(product.id);
    } else {
      addToFavorites(product.id);
    }
  };

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-6 hover:border-neon-purple/30 transition-colors">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Product Image */}
        <Link href={`/produto/${product.id}`} className="flex-shrink-0">
          <div className="relative w-24 h-24 bg-gray-900 rounded-lg overflow-hidden hover:scale-105 transition-transform">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>
        </Link>

        {/* Product Info */}
        <div className="flex-1 space-y-2">
          <Link 
            href={`/produto/${product.id}`}
            className="text-dark-text font-semibold hover:text-neon-purple transition-colors line-clamp-2"
          >
            {product.name}
          </Link>
          
          <div className="flex items-center space-x-4 text-sm text-dark-muted">
            <span className="capitalize">{product.category}</span>
            {product.inStock ? (
              <span className="text-neon-green">Em estoque</span>
            ) : (
              <span className="text-red-400">Esgotado</span>
            )}
          </div>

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
        </div>

        {/* Quantity and Actions */}
        <div className="flex flex-col sm:items-end space-y-4">
          {/* Quantity Controls */}
          <div className="flex items-center bg-dark-bg border border-dark-border rounded-lg">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              className="p-2 hover:bg-dark-card transition-colors disabled:opacity-50"
              disabled={quantity <= 1}
            >
              <Minus size={16} />
            </button>
            <span className="px-4 py-2 text-dark-text font-medium min-w-[3rem] text-center">
              {quantity}
            </span>
            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              className="p-2 hover:bg-dark-card transition-colors disabled:opacity-50"
              disabled={quantity >= 10}
            >
              <Plus size={16} />
            </button>
          </div>

          {/* Item Total */}
          <div className="text-right">
            <div className="text-lg font-bold text-dark-text">
              {formatCurrency(itemTotal)}
            </div>
            {quantity > 1 && (
              <div className="text-xs text-dark-muted">
                {quantity}x {formatCurrency(product.price)}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleToggleFavorite}
              className="p-2 text-dark-muted hover:text-red-500 transition-colors"
              title={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
            >
              <Heart size={16} className={isFavorite ? 'fill-current text-red-500' : ''} />
            </button>
            
            <button
              onClick={handleRemove}
              className="p-2 text-dark-muted hover:text-red-500 transition-colors"
              title="Remover do carrinho"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

