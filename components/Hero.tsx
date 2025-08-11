'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react';
import { Button } from './ui/Button';

export const Hero: React.FC = () => {
  const features = [
    {
      icon: Zap,
      title: 'Tecnologia de Ponta',
      description: 'Os mais novos lançamentos em tech',
    },
    {
      icon: Shield,
      title: 'Garantia Estendida',
      description: 'Proteção completa para seus gadgets',
    },
    {
      icon: Truck,
      title: 'Entrega Rápida',
      description: 'Receba em até 24h em SP',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-dark-bg via-dark-card to-dark-bg">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-cyber-grid opacity-20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-neon-purple via-neon-blue to-neon-green bg-clip-text text-transparent">
                  Tecnologia
                </span>
                <br />
                <span className="text-dark-text">
                  do Futuro
                </span>
              </h1>
              
              <p className="text-xl text-dark-muted leading-relaxed max-w-lg">
                Descubra os gadgets mais inovadores, eletrônicos de última geração 
                e acessórios tech que vão transformar seu dia a dia.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/?category=smartphones">
                <Button size="lg" className="w-full sm:w-auto">
                  Explorar Produtos
                  <ArrowRight size={20} className="ml-2" />
                </Button>
              </Link>
              
              <Link href="/?featured=true">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Ver Destaques
                </Button>
              </Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="text-center sm:text-left">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-neon-purple to-neon-blue rounded-lg mb-3">
                      <Icon size={24} className="text-white" />
                    </div>
                    <h3 className="font-semibold text-dark-text mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-dark-muted">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="relative w-full h-96 lg:h-[500px]">
              {/* Floating Cards */}
              <div className="absolute top-0 right-0 w-48 h-32 bg-gradient-to-r from-neon-purple to-neon-blue rounded-lg p-4 transform rotate-6 hover:rotate-12 transition-transform duration-300">
                <div className="text-white text-sm font-semibold">iPhone 15 Pro Max</div>
                <div className="text-white/80 text-xs mt-2">A partir de R$ 7.999</div>
              </div>
              
              <div className="absolute top-20 left-0 w-48 h-32 bg-gradient-to-r from-neon-blue to-neon-green rounded-lg p-4 transform -rotate-6 hover:-rotate-12 transition-transform duration-300">
                <div className="text-white text-sm font-semibold">MacBook Pro M3</div>
                <div className="text-white/80 text-xs mt-2">A partir de R$ 12.999</div>
              </div>
              
              <div className="absolute bottom-20 right-8 w-48 h-32 bg-gradient-to-r from-neon-green to-neon-purple rounded-lg p-4 transform rotate-3 hover:rotate-6 transition-transform duration-300">
                <div className="text-white text-sm font-semibold">PlayStation 5</div>
                <div className="text-white/80 text-xs mt-2">A partir de R$ 3.999</div>
              </div>
              
              {/* Central Glow */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-neon-purple/30 rounded-full blur-2xl animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
