'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, Eye, EyeOff, User, ArrowLeft } from 'lucide-react';
import { useApp, useAppActions } from '@/contexts/AppContext';
import { isValidEmail, generateId } from '@/utils';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

export default function LoginPage() {
  const router = useRouter();
  const { state } = useApp();
  const { login, logout } = useAppActions();
  
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  
  const [errors, setErrors] = useState<Partial<typeof formData>>({});

  // If user is already logged in, show profile
  if (state.auth.isAuthenticated && state.auth.user) {
    return (
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Card className="text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-neon-purple to-neon-blue rounded-full flex items-center justify-center mx-auto mb-6">
            <User size={40} className="text-white" />
          </div>
          
          <h1 className="text-2xl font-bold text-dark-text mb-2">
            Olá, {state.auth.user.name}!
          </h1>
          
          <p className="text-dark-muted mb-6">
            Você está logado na sua conta Zanvexis.
          </p>
          
          <div className="space-y-4">
            <div className="text-left space-y-2">
              <div className="flex items-center justify-between py-2 border-b border-dark-border">
                <span className="text-dark-muted">Nome:</span>
                <span className="text-dark-text">{state.auth.user.name}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-dark-border">
                <span className="text-dark-muted">E-mail:</span>
                <span className="text-dark-text">{state.auth.user.email}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-dark-muted">ID:</span>
                <span className="text-dark-text font-mono text-sm">{state.auth.user.id}</span>
              </div>
            </div>
            
            <div className="flex flex-col space-y-3">
              <Link href="/">
                <Button className="w-full">
                  Continuar Comprando
                </Button>
              </Link>
              
              <Button 
                variant="outline" 
                onClick={logout}
                className="w-full"
              >
                Sair da Conta
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<typeof formData> = {};

    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Senha é obrigatória';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Senha deve ter pelo menos 6 caracteres';
    }

    if (!isLogin) {
      if (!formData.name.trim()) {
        newErrors.name = 'Nome é obrigatório';
      }

      if (!formData.confirmPassword.trim()) {
        newErrors.confirmPassword = 'Confirmação de senha é obrigatória';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Senhas não conferem';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock login/register
    const userData = {
      id: generateId(),
      name: isLogin ? formData.email.split('@')[0] : formData.name,
      email: formData.email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.email}`,
    };

    login(userData);
    setIsLoading(false);
    
    // Redirect to previous page or home
    const returnUrl = typeof window !== 'undefined' 
      ? new URLSearchParams(window.location.search).get('returnUrl') || '/' 
      : '/';
    router.push(returnUrl);
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
    setErrors({});
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" className="flex items-center space-x-2">
              <ArrowLeft size={16} />
              <span>Voltar</span>
            </Button>
          </Link>
        </div>

        <Card>
          {/* Header */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-neon-purple to-neon-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">Z</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent">
                Zanvexis
              </span>
            </Link>
            
            <h1 className="text-2xl font-bold text-dark-text mb-2">
              {isLogin ? 'Entrar na sua conta' : 'Criar nova conta'}
            </h1>
            
            <p className="text-dark-muted">
              {isLogin 
                ? 'Acesse sua conta para continuar suas compras' 
                : 'Crie uma conta e aproveite as ofertas exclusivas'
              }
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <Input
                label="Nome Completo"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                error={errors.name}
                icon={<User size={20} />}
                placeholder="Seu nome completo"
              />
            )}

            <Input
              label="E-mail"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              error={errors.email}
              icon={<Mail size={20} />}
              placeholder="seu@email.com"
            />

            <div className="relative">
              <Input
                label="Senha"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                error={errors.password}
                icon={<Lock size={20} />}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] text-dark-muted hover:text-dark-text transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {!isLogin && (
              <Input
                label="Confirmar Senha"
                type={showPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                error={errors.confirmPassword}
                icon={<Lock size={20} />}
                placeholder="••••••••"
              />
            )}

            {isLogin && (
              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-neon-purple bg-dark-bg border-dark-border rounded focus:ring-neon-purple focus:ring-2"
                  />
                  <span className="text-sm text-dark-text">Lembrar de mim</span>
                </label>
                
                <button type="button" className="text-sm text-neon-purple hover:text-neon-blue transition-colors">
                  Esqueceu a senha?
                </button>
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full"
              isLoading={isLoading}
            >
              {isLogin ? 'Entrar' : 'Criar Conta'}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-dark-bg border border-dark-border rounded-lg">
            <h3 className="text-sm font-medium text-dark-text mb-2">Conta Demo:</h3>
            <div className="text-xs text-dark-muted space-y-1">
              <div>E-mail: demo@zanvexis.com</div>
              <div>Senha: demo123</div>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full mt-3"
              onClick={() => {
                setFormData(prev => ({
                  ...prev,
                  email: 'demo@zanvexis.com',
                  password: 'demo123'
                }));
              }}
            >
              Usar Conta Demo
            </Button>
          </div>

          {/* Toggle */}
          <div className="mt-8 text-center">
            <p className="text-dark-muted">
              {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}
              {' '}
              <button
                type="button"
                onClick={toggleMode}
                className="text-neon-purple hover:text-neon-blue transition-colors font-medium"
              >
                {isLogin ? 'Criar conta' : 'Entrar'}
              </button>
            </p>
          </div>

          {/* Social Login */}
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-dark-border" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-dark-card text-dark-muted">Ou continue com</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button variant="outline" className="w-full">
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </Button>
              
              <Button variant="outline" className="w-full">
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

