'use client';

import React, { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal, Grid, List } from 'lucide-react';
import { Product } from '@/types';
import { filterProducts, sortProducts, getCategories, formatCategoryName } from '@/utils';
import { ProductCard } from './ProductCard';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Loading } from './ui/Loading';

interface ProductGridProps {
  products: Product[];
  searchTerm?: string;
  category?: string;
  featured?: boolean;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  searchTerm = '',
  category = '',
  featured = false,
}) => {
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState({
    priceRange: [0, 20000] as [number, number],
    minRating: 0,
    inStock: false,
  });

  const categories = useMemo(() => getCategories(products), [products]);

  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Apply search filter
    if (searchTerm) {
      filtered = filterProducts(filtered, searchTerm);
    }

    // Apply category filter
    if (category) {
      filtered = filtered.filter(product => product.category === category);
    }

    // Apply featured filter
    if (featured) {
      filtered = filtered.filter(product => product.featured);
    }

    // Apply price range filter
    filtered = filtered.filter(
      product => product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    );

    // Apply rating filter
    if (filters.minRating > 0) {
      filtered = filtered.filter(product => product.rating >= filters.minRating);
    }

    // Apply stock filter
    if (filters.inStock) {
      filtered = filtered.filter(product => product.inStock);
    }

    // Apply sorting
    return sortProducts(filtered, sortBy);
  }, [products, searchTerm, category, featured, filters, sortBy]);

  const handlePriceRangeChange = (index: number, value: string) => {
    const newRange = [...filters.priceRange] as [number, number];
    newRange[index] = Number(value);
    setFilters(prev => ({ ...prev, priceRange: newRange }));
  };

  const clearFilters = () => {
    setFilters({
      priceRange: [0, 20000],
      minRating: 0,
      inStock: false,
    });
  };

  if (!products.length) {
    return (
      <div className="text-center py-20">
        <Loading size="lg" text="Carregando produtos..." />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-dark-text">
            {category ? formatCategoryName(category) : featured ? 'Produtos em Destaque' : 'Todos os Produtos'}
          </h2>
          <p className="text-dark-muted mt-2">
            {filteredProducts.length} produto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          {/* View Mode */}
          <div className="flex items-center bg-dark-card rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'grid' ? 'bg-neon-purple text-white' : 'text-dark-muted hover:text-dark-text'
              }`}
            >
              <Grid size={16} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'list' ? 'bg-neon-purple text-white' : 'text-dark-muted hover:text-dark-text'
              }`}
            >
              <List size={16} />
            </button>
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-dark-text focus:border-neon-purple focus:outline-none"
          >
            <option value="newest">Mais Recentes</option>
            <option value="price-low">Menor Preço</option>
            <option value="price-high">Maior Preço</option>
            <option value="rating">Melhor Avaliação</option>
            <option value="name">Nome A-Z</option>
          </select>

          {/* Filters Toggle */}
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2"
          >
            <SlidersHorizontal size={16} />
            <span>Filtros</span>
          </Button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-dark-card border border-dark-border rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-dark-text mb-3">
                Faixa de Preço
              </label>
              <div className="space-y-2">
                <Input
                  type="number"
                  placeholder="Min"
                  value={filters.priceRange[0]}
                  onChange={(e) => handlePriceRangeChange(0, e.target.value)}
                />
                <Input
                  type="number"
                  placeholder="Max"
                  value={filters.priceRange[1]}
                  onChange={(e) => handlePriceRangeChange(1, e.target.value)}
                />
              </div>
            </div>

            {/* Rating */}
            <div>
              <label className="block text-sm font-medium text-dark-text mb-3">
                Avaliação Mínima
              </label>
              <select
                value={filters.minRating}
                onChange={(e) => setFilters(prev => ({ ...prev, minRating: Number(e.target.value) }))}
                className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-dark-text focus:border-neon-purple focus:outline-none"
              >
                <option value={0}>Todas</option>
                <option value={1}>1+ Estrelas</option>
                <option value={2}>2+ Estrelas</option>
                <option value={3}>3+ Estrelas</option>
                <option value={4}>4+ Estrelas</option>
                <option value={4.5}>4.5+ Estrelas</option>
              </select>
            </div>

            {/* Stock */}
            <div>
              <label className="block text-sm font-medium text-dark-text mb-3">
                Disponibilidade
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={filters.inStock}
                  onChange={(e) => setFilters(prev => ({ ...prev, inStock: e.target.checked }))}
                  className="w-4 h-4 text-neon-purple bg-dark-bg border-dark-border rounded focus:ring-neon-purple focus:ring-2"
                />
                <span className="text-dark-text">Apenas em estoque</span>
              </label>
            </div>

            {/* Clear Filters */}
            <div className="flex items-end">
              <Button variant="outline" onClick={clearFilters} className="w-full">
                Limpar Filtros
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="w-24 h-24 bg-dark-card rounded-full flex items-center justify-center mx-auto mb-4">
            <Filter size={32} className="text-dark-muted" />
          </div>
          <h3 className="text-xl font-semibold text-dark-text mb-2">
            Nenhum produto encontrado
          </h3>
          <p className="text-dark-muted mb-6">
            Tente ajustar os filtros ou fazer uma nova busca.
          </p>
          <Button onClick={clearFilters}>
            Limpar Filtros
          </Button>
        </div>
      )}
    </div>
  );
};

