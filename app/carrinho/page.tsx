'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, ArrowLeft, Truck, Shield, CreditCard } from 'lucide-react';
import { useApp, useAppActions } from '@/contexts/AppContext';
import { formatCurrency } from '@/utils';
import { CartItem } from '@/components/CartItem';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import productsData from '@/data/products.json';
import { Product } from '@/types';

export default function CartPage() {
  const { state } = useApp();
  const { clearCart } = useAppActions();
  
  const { items, total, itemCount } = state.cart;
  
  // Calculate shipping
  const shippingThreshold = 200;
  const shippingCost = total >= shippingThreshold ? 0 : 25;
  const finalTotal = total + shippingCost;

  // Suggested products (featured products not in cart)
  const cartProductIds = items.map(item => item.product.id);
  const products = productsData as Product[];
  const suggestedProducts = products
    .filter(product => product.featured && !cartProductIds.includes(product.id))
    .slice(0, 4);

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <div className="w-32 h-32 bg-dark-card rounded-full flex items-center justify-center mx-auto mb-8">
            <ShoppingBag size={64} className="text-dark-muted" />
          </div>
          
          <h1 className="text-3xl font-bold text-dark-text mb-4">
            Seu carrinho está vazio
          </h1>
          
          <p className="text-dark-muted mb-8 max-w-md mx-auto">
            Que tal adicionar alguns produtos incríveis? Explore nossa seleção de gadgets e tecnologia.
          </p>
          
          <Link href="/">
            <Button size="lg" className="inline-flex items-center space-x-2">
              <ArrowLeft size={20} />
              <span>Continuar Comprando</span>
            </Button>
          </Link>
        </div>

        {/* Suggested Products */}
        {suggestedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-dark-text mb-8 text-center">
              Produtos em Destaque
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {suggestedProducts.map((product) => (
                <ProductCard key={product.id} product={product as Product} />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Carrinho</h1>
          <p className="text-dark-muted mt-2">
            {itemCount} {itemCount === 1 ? 'item' : 'itens'} no seu carrinho
          </p>
        </div>
        
        <Link href="/">
          <Button variant="outline" className="flex items-center space-x-2">
            <ArrowLeft size={16} />
            <span>Continuar Comprando</span>
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
          
          {/* Clear Cart */}
          <div className="pt-4">
            <Button 
              variant="outline" 
              onClick={clearCart}
              className="text-red-400 border-red-400 hover:bg-red-400 hover:text-white"
            >
              Limpar Carrinho
            </Button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <h2 className="text-xl font-bold text-dark-text mb-6">Resumo do Pedido</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-dark-text">
                <span>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'itens'})</span>
                <span>{formatCurrency(total)}</span>
              </div>
              
              <div className="flex justify-between text-dark-text">
                <span>Frete</span>
                <span className={shippingCost === 0 ? 'text-neon-green' : ''}>
                  {shippingCost === 0 ? 'GRÁTIS' : formatCurrency(shippingCost)}
                </span>
              </div>
              
              {total < shippingThreshold && (
                <div className="text-xs text-dark-muted bg-dark-bg p-3 rounded-lg">
                  Adicione mais {formatCurrency(shippingThreshold - total)} para ganhar frete grátis!
                </div>
              )}
              
              <div className="border-t border-dark-border pt-4">
                <div className="flex justify-between text-lg font-bold text-dark-text">
                  <span>Total</span>
                  <span className="text-neon-green">{formatCurrency(finalTotal)}</span>
                </div>
              </div>
            </div>

            {/* Checkout Button */}
            <Link href="/checkout">
              <Button size="lg" className="w-full mb-6">
                Finalizar Compra
              </Button>
            </Link>

            {/* Security Features */}
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3 text-dark-muted">
                <div className="w-6 h-6 bg-neon-green/20 rounded-full flex items-center justify-center">
                  <Truck size={14} className="text-neon-green" />
                </div>
                <span>Entrega rápida e segura</span>
              </div>
              
              <div className="flex items-center space-x-3 text-dark-muted">
                <div className="w-6 h-6 bg-neon-blue/20 rounded-full flex items-center justify-center">
                  <Shield size={14} className="text-neon-blue" />
                </div>
                <span>Compra 100% protegida</span>
              </div>
              
              <div className="flex items-center space-x-3 text-dark-muted">
                <div className="w-6 h-6 bg-neon-purple/20 rounded-full flex items-center justify-center">
                  <CreditCard size={14} className="text-neon-purple" />
                </div>
                <span>Pagamento seguro</span>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mt-6 pt-6 border-t border-dark-border">
              <h3 className="text-sm font-medium text-dark-text mb-3">Formas de Pagamento</h3>
              <div className="grid grid-cols-3 gap-2">
                {['Visa', 'Master', 'PIX'].map((method) => (
                  <div key={method} className="bg-dark-bg border border-dark-border rounded p-2 text-center text-xs text-dark-muted">
                    {method}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Suggested Products */}
      {suggestedProducts.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-dark-text mb-8">
            Você também pode gostar
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {suggestedProducts.map((product) => (
              <ProductCard key={product.id} product={product as Product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

