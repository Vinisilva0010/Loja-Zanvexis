'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { 
  ShoppingCart, 
  Heart, 
  Star, 
  Truck, 
  Shield, 
  ArrowLeft, 
  Plus, 
  Minus,
  Share2,
  MessageCircle
} from 'lucide-react';
import { Product } from '@/types';
import { formatCurrency, calculateDiscount, getStarRating } from '@/utils';
import { useApp, useAppActions } from '@/contexts/AppContext';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { ProductCard } from '@/components/ProductCard';
import productsData from '@/data/products.json';

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const { state } = useApp();
  const { addToCart, addToFavorites, removeFromFavorites } = useAppActions();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const products = productsData as Product[];
  const product = products.find((p: Product) => p.id === parseInt(params.id));
  
  if (!product) {
    notFound();
  }

  const isFavorite = state.favorites.includes(product.id);
  const isInCart = state.cart.items.some(item => item.product.id === product.id);
  const discount = product.originalPrice ? calculateDiscount(product.originalPrice, product.price) : 0;
  const { full, half, empty } = getStarRating(product.rating);
  
  // Related products (same category, different product)
  const relatedProducts = products
    .filter((p: Product) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleToggleFavorite = () => {
    if (isFavorite) {
      removeFromFavorites(product.id);
    } else {
      addToFavorites(product.id);
    }
  };

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  // Mock images (using the same image for demo)
  const productImages = [product.image, product.image, product.image];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-sm text-dark-muted mb-8">
        <Link href="/" className="hover:text-neon-purple transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link 
          href={`/?category=${product.category}`} 
          className="hover:text-neon-purple transition-colors capitalize"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-dark-text">{product.name}</span>
      </div>

      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => typeof window !== 'undefined' && window.history.back()}
        className="mb-6 flex items-center space-x-2"
      >
        <ArrowLeft size={16} />
        <span>Voltar</span>
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="relative aspect-square overflow-hidden rounded-lg bg-dark-card">
            <Image
              src={productImages[selectedImage]}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col space-y-2">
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
          </div>

          {/* Thumbnail Images */}
          <div className="flex space-x-2">
            {productImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                  selectedImage === index
                    ? 'border-neon-purple'
                    : 'border-dark-border hover:border-neon-purple/50'
                }`}
              >
                <Image
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-dark-text mb-2">
              {product.name}
            </h1>
            
            {/* Rating */}
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-1">
                {Array.from({ length: full }, (_, i) => (
                  <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                ))}
                {half && <Star size={18} className="text-yellow-400 fill-yellow-400/50" />}
                {Array.from({ length: empty }, (_, i) => (
                  <Star key={i} size={18} className="text-gray-600" />
                ))}
                <span className="text-dark-text font-medium ml-2">
                  {product.rating}
                </span>
              </div>
              <span className="text-dark-muted">
                ({product.reviews} avaliações)
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-neon-green">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-dark-muted line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
            </div>
            {discount > 0 && (
              <p className="text-neon-green text-sm">
                Economia de {formatCurrency(product.originalPrice! - product.price)} ({discount}% OFF)
              </p>
            )}
          </div>

          {/* Description */}
          <p className="text-dark-muted leading-relaxed">
            {product.description}
          </p>

          {/* Quantity and Add to Cart */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <span className="text-dark-text font-medium">Quantidade:</span>
              <div className="flex items-center bg-dark-card border border-dark-border rounded-lg">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  className="p-3 hover:bg-dark-border transition-colors"
                  disabled={quantity <= 1}
                >
                  <Minus size={16} />
                </button>
                <span className="px-4 py-3 text-dark-text font-medium min-w-[3rem] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  className="p-3 hover:bg-dark-border transition-colors"
                  disabled={quantity >= 10}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 flex items-center justify-center space-x-2"
                size="lg"
              >
                <ShoppingCart size={20} />
                <span>{isInCart ? 'Adicionar Mais' : 'Adicionar ao Carrinho'}</span>
              </Button>

              <Button
                onClick={handleToggleFavorite}
                variant="secondary"
                className="flex items-center justify-center space-x-2"
                size="lg"
              >
                <Heart 
                  size={20} 
                  className={isFavorite ? 'fill-current' : ''} 
                />
                <span>{isFavorite ? 'Favoritado' : 'Favoritar'}</span>
              </Button>
            </div>
          </div>

          {/* Share */}
          <div className="flex items-center space-x-4 pt-4 border-t border-dark-border">
            <span className="text-dark-text font-medium">Compartilhar:</span>
            <Button variant="ghost" size="sm">
              <Share2 size={16} className="mr-2" />
              Compartilhar
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-8 h-8 bg-neon-green/20 rounded-full flex items-center justify-center">
                <Truck size={16} className="text-neon-green" />
              </div>
              <div>
                <div className="text-dark-text font-medium">Frete Grátis</div>
                <div className="text-dark-muted">Para pedidos acima de R$ 200</div>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-sm">
              <div className="w-8 h-8 bg-neon-blue/20 rounded-full flex items-center justify-center">
                <Shield size={16} className="text-neon-blue" />
              </div>
              <div>
                <div className="text-dark-text font-medium">Garantia Estendida</div>
                <div className="text-dark-muted">1 ano de garantia</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications */}
      <Card className="mt-12">
        <h2 className="text-2xl font-bold text-dark-text mb-6">Especificações</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(product.specifications)
            .filter(([_, value]) => value !== undefined)
            .map(([key, value]) => (
            <div key={key} className="flex justify-between py-2 border-b border-dark-border last:border-b-0">
              <span className="text-dark-muted capitalize">
                {key.replace('_', ' ')}:
              </span>
              <span className="text-dark-text font-medium">{value}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-dark-text mb-8">Produtos Relacionados</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct: Product) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

