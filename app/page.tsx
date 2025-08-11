'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Hero } from '@/components/Hero';
import { ProductGrid } from '@/components/ProductGrid';
import { Loading } from '@/components/ui/Loading';
import productsData from '@/data/products.json';
import { Product } from '@/types';

function HomeContent() {
  const searchParams = useSearchParams();
  const searchTerm = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const featured = searchParams.get('featured') === 'true';

  const products = productsData as Product[];

  return (
    <>
      {/* Show hero only on main page */}
      {!searchTerm && !category && !featured && <Hero />}
      
      {/* Products Grid */}
      <ProductGrid
        products={products}
        searchTerm={searchTerm}
        category={category}
        featured={featured}
      />
    </>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<Loading size="lg" text="Carregando..." />}>
      <HomeContent />
    </Suspense>
  );
}

