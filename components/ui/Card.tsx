'use client';

import React from 'react';
import { cn } from '@/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hover = true,
  padding = 'md',
}) => {
  const baseStyles = 'bg-dark-card border border-dark-border rounded-lg transition-all duration-300';
  const hoverStyles = hover ? 'hover:border-neon-purple/50 hover:shadow-lg hover:shadow-neon-purple/20 hover:-translate-y-1' : '';
  
  const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={cn(
        baseStyles,
        hoverStyles,
        paddingStyles[padding],
        className
      )}
    >
      {children}
    </div>
  );
};

