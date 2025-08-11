'use client';

import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        {/* 404 Visual */}
        <div className="relative mb-8">
          <h1 className="text-9xl font-bold bg-gradient-to-r from-neon-purple via-neon-blue to-neon-green bg-clip-text text-transparent">
            404
          </h1>
          <div className="absolute inset-0 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-green opacity-20 blur-3xl" />
        </div>

        {/* Content */}
        <div className="space-y-6 max-w-md mx-auto">
          <h2 className="text-3xl font-bold text-dark-text">
            Página não encontrada
          </h2>
          
          <p className="text-dark-muted leading-relaxed">
            Ops! A página que você está procurando não existe ou foi movida. 
            Que tal explorar nossos produtos incríveis?
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button size="lg" className="w-full sm:w-auto">
                <Home size={20} className="mr-2" />
                Ir para Home
              </Button>
            </Link>
            
            <Button 
              variant="outline" 
              size="lg" 
              onClick={() => typeof window !== 'undefined' && window.history.back()}
              className="w-full sm:w-auto"
            >
              <ArrowLeft size={20} className="mr-2" />
              Voltar
            </Button>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-sm text-dark-muted">
          <p>Se você acredita que isso é um erro, entre em contato conosco.</p>
        </div>
      </div>
    </div>
  );
}
