'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CreditCard, MapPin, User, Phone, Mail, Lock, CheckCircle } from 'lucide-react';
import { useApp, useAppActions } from '@/contexts/AppContext';
import { formatCurrency, isValidEmail } from '@/utils';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Loading } from '@/components/ui/Loading';

interface FormData {
  // Personal Info
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  
  // Address
  zipCode: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
  
  // Payment
  paymentMethod: 'credit' | 'debit' | 'pix';
  cardNumber: string;
  cardName: string;
  expiryDate: string;
  cvv: string;
  installments: number;
}

export const dynamic = 'force-dynamic';

export default function CheckoutPage() {
  const router = useRouter();
  const { state } = useApp();
  const { clearCart } = useAppActions();
  
  // Client-side only guard
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState('');
  
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    zipCode: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: '',
    paymentMethod: 'credit',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    installments: 1,
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});

  const { items, total, itemCount } = state.cart;
  const shippingCost = total >= 200 ? 0 : 25;
  const finalTotal = total + shippingCost;

  // Show loading on server side
  if (!isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-neon-purple border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-dark-muted">Carregando checkout...</p>
        </div>
      </div>
    );
  }

  // Redirect if cart is empty
  if (items.length === 0 && !orderComplete) {
    router.push('/carrinho');
    return null;
  }

  const handleInputChange = (field: keyof FormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<FormData> = {};

    if (step === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = 'Nome é obrigatório';
      if (!formData.lastName.trim()) newErrors.lastName = 'Sobrenome é obrigatório';
      if (!formData.email.trim()) newErrors.email = 'E-mail é obrigatório';
      else if (!isValidEmail(formData.email)) newErrors.email = 'E-mail inválido';
      if (!formData.phone.trim()) newErrors.phone = 'Telefone é obrigatório';
    }

    if (step === 2) {
      if (!formData.zipCode.trim()) newErrors.zipCode = 'CEP é obrigatório';
      if (!formData.street.trim()) newErrors.street = 'Rua é obrigatória';
      if (!formData.number.trim()) newErrors.number = 'Número é obrigatório';
      if (!formData.neighborhood.trim()) newErrors.neighborhood = 'Bairro é obrigatório';
      if (!formData.city.trim()) newErrors.city = 'Cidade é obrigatória';
      if (!formData.state.trim()) newErrors.state = 'Estado é obrigatório';
    }

    if (step === 3 && formData.paymentMethod !== 'pix') {
      if (!formData.cardNumber.trim()) newErrors.cardNumber = 'Número do cartão é obrigatório';
      if (!formData.cardName.trim()) newErrors.cardName = 'Nome no cartão é obrigatório';
      if (!formData.expiryDate.trim()) newErrors.expiryDate = 'Validade é obrigatória';
      if (!formData.cvv.trim()) newErrors.cvv = 'CVV é obrigatório';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate order ID
    const newOrderId = `ZTX${Date.now().toString().slice(-6)}`;
    setOrderId(newOrderId);
    setOrderComplete(true);
    clearCart();
    setIsLoading(false);
  };

  if (orderComplete) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Card className="text-center">
          <div className="w-20 h-20 bg-neon-green/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-neon-green" />
          </div>
          
          <h1 className="text-3xl font-bold text-dark-text mb-4">
            Pedido Realizado com Sucesso!
          </h1>
          
          <p className="text-dark-muted mb-6">
            Seu pedido foi processado e você receberá um e-mail de confirmação em breve.
          </p>
          
          <div className="bg-dark-bg rounded-lg p-6 mb-6">
            <div className="text-sm text-dark-muted mb-2">Número do Pedido</div>
            <div className="text-2xl font-bold text-neon-purple">#{orderId}</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-dark-muted mb-8">
            <div>
              <strong className="text-dark-text">Total do Pedido:</strong><br />
              {formatCurrency(finalTotal)}
            </div>
            <div>
              <strong className="text-dark-text">Forma de Pagamento:</strong><br />
              {formData.paymentMethod === 'pix' ? 'PIX' : `Cartão de ${formData.paymentMethod === 'credit' ? 'Crédito' : 'Débito'}`}
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button size="lg">Continuar Comprando</Button>
            </Link>
            <Button variant="outline" size="lg">
              Acompanhar Pedido
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const steps = [
    { id: 1, title: 'Dados Pessoais', icon: User },
    { id: 2, title: 'Endereço', icon: MapPin },
    { id: 3, title: 'Pagamento', icon: CreditCard },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Finalizar Compra</h1>
          <p className="text-dark-muted mt-2">
            Complete seu pedido de {itemCount} {itemCount === 1 ? 'item' : 'itens'}
          </p>
        </div>
        
        <Link href="/carrinho">
          <Button variant="outline" className="flex items-center space-x-2">
            <ArrowLeft size={16} />
            <span>Voltar ao Carrinho</span>
          </Button>
        </Link>
      </div>

      {/* Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-center space-x-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;
            
            return (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center space-x-3 ${
                  index < steps.length - 1 ? 'mr-8' : ''
                }`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                    isCompleted 
                      ? 'bg-neon-green border-neon-green text-white' 
                      : isActive 
                      ? 'border-neon-purple text-neon-purple' 
                      : 'border-dark-border text-dark-muted'
                  }`}>
                    {isCompleted ? (
                      <CheckCircle size={20} />
                    ) : (
                      <Icon size={20} />
                    )}
                  </div>
                  <span className={`text-sm font-medium ${
                    isActive ? 'text-neon-purple' : isCompleted ? 'text-neon-green' : 'text-dark-muted'
                  }`}>
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-px ml-8 ${
                    isCompleted ? 'bg-neon-green' : 'bg-dark-border'
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <Card>
            {/* Step 1: Personal Info */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-dark-text flex items-center space-x-2">
                  <User size={24} />
                  <span>Dados Pessoais</span>
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Nome *"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    error={errors.firstName}
                  />
                  <Input
                    label="Sobrenome *"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    error={errors.lastName}
                  />
                </div>
                
                <Input
                  label="E-mail *"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  error={errors.email}
                  icon={<Mail size={20} />}
                />
                
                <Input
                  label="Telefone *"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  error={errors.phone}
                  icon={<Phone size={20} />}
                />
              </div>
            )}

            {/* Step 2: Address */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-dark-text flex items-center space-x-2">
                  <MapPin size={24} />
                  <span>Endereço de Entrega</span>
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="CEP *"
                    value={formData.zipCode}
                    onChange={(e) => handleInputChange('zipCode', e.target.value)}
                    error={errors.zipCode}
                    placeholder="00000-000"
                  />
                  <div className="md:col-span-2">
                    <Input
                      label="Rua *"
                      value={formData.street}
                      onChange={(e) => handleInputChange('street', e.target.value)}
                      error={errors.street}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="Número *"
                    value={formData.number}
                    onChange={(e) => handleInputChange('number', e.target.value)}
                    error={errors.number}
                  />
                  <div className="md:col-span-2">
                    <Input
                      label="Complemento"
                      value={formData.complement}
                      onChange={(e) => handleInputChange('complement', e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="Bairro *"
                    value={formData.neighborhood}
                    onChange={(e) => handleInputChange('neighborhood', e.target.value)}
                    error={errors.neighborhood}
                  />
                  <Input
                    label="Cidade *"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    error={errors.city}
                  />
                  <Input
                    label="Estado *"
                    value={formData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                    error={errors.state}
                    placeholder="SP"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-dark-text flex items-center space-x-2">
                  <CreditCard size={24} />
                  <span>Pagamento</span>
                </h2>
                
                {/* Payment Method */}
                <div>
                  <label className="block text-sm font-medium text-dark-text mb-3">
                    Forma de Pagamento
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { id: 'credit', label: 'Cartão de Crédito', desc: 'Até 12x sem juros' },
                      { id: 'debit', label: 'Cartão de Débito', desc: 'À vista' },
                      { id: 'pix', label: 'PIX', desc: '5% de desconto' },
                    ].map((method) => (
                      <button
                        key={method.id}
                        onClick={() => handleInputChange('paymentMethod', method.id)}
                        className={`p-4 border rounded-lg text-left transition-colors ${
                          formData.paymentMethod === method.id
                            ? 'border-neon-purple bg-neon-purple/10'
                            : 'border-dark-border hover:border-neon-purple/50'
                        }`}
                      >
                        <div className="font-medium text-dark-text">{method.label}</div>
                        <div className="text-sm text-dark-muted">{method.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Card Details */}
                {formData.paymentMethod !== 'pix' && (
                  <div className="space-y-4">
                    <Input
                      label="Número do Cartão *"
                      value={formData.cardNumber}
                      onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                      error={errors.cardNumber}
                      placeholder="0000 0000 0000 0000"
                      icon={<CreditCard size={20} />}
                    />
                    
                    <Input
                      label="Nome no Cartão *"
                      value={formData.cardName}
                      onChange={(e) => handleInputChange('cardName', e.target.value)}
                      error={errors.cardName}
                    />
                    
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Validade *"
                        value={formData.expiryDate}
                        onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                        error={errors.expiryDate}
                        placeholder="MM/AA"
                      />
                      <Input
                        label="CVV *"
                        value={formData.cvv}
                        onChange={(e) => handleInputChange('cvv', e.target.value)}
                        error={errors.cvv}
                        placeholder="000"
                        icon={<Lock size={20} />}
                      />
                    </div>

                    {formData.paymentMethod === 'credit' && (
                      <div>
                        <label className="block text-sm font-medium text-dark-text mb-2">
                          Parcelas
                        </label>
                        <select
                          value={formData.installments}
                          onChange={(e) => handleInputChange('installments', Number(e.target.value))}
                          className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-3 text-dark-text focus:border-neon-purple focus:outline-none"
                        >
                          {Array.from({ length: 12 }, (_, i) => i + 1).map((num) => (
                            <option key={num} value={num}>
                              {num}x de {formatCurrency(finalTotal / num)} {num === 1 ? 'à vista' : 'sem juros'}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                )}

                {formData.paymentMethod === 'pix' && (
                  <div className="bg-dark-bg border border-dark-border rounded-lg p-6 text-center">
                    <div className="text-neon-green font-bold text-xl mb-2">
                      {formatCurrency(finalTotal * 0.95)}
                    </div>
                    <div className="text-dark-muted text-sm">
                      5% de desconto no PIX
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-dark-border">
              <Button
                variant="outline"
                onClick={handlePrevStep}
                disabled={currentStep === 1}
              >
                Voltar
              </Button>
              
              {currentStep < 3 ? (
                <Button onClick={handleNextStep}>
                  Continuar
                </Button>
              ) : (
                <Button onClick={handleSubmit} isLoading={isLoading}>
                  {isLoading ? 'Processando...' : 'Finalizar Pedido'}
                </Button>
              )}
            </div>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <h3 className="text-lg font-bold text-dark-text mb-4">Resumo do Pedido</h3>
            
            <div className="space-y-3 mb-6">
              {items.slice(0, 3).map((item) => (
                <div key={item.id} className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-dark-bg rounded border">
                    {/* Placeholder for product image */}
                  </div>
                  <div className="flex-1 text-sm">
                    <div className="text-dark-text line-clamp-1">{item.product.name}</div>
                    <div className="text-dark-muted">Qtd: {item.quantity}</div>
                  </div>
                  <div className="text-sm font-medium text-dark-text">
                    {formatCurrency(item.product.price * item.quantity)}
                  </div>
                </div>
              ))}
              
              {items.length > 3 && (
                <div className="text-center text-dark-muted text-sm">
                  +{items.length - 3} outros itens
                </div>
              )}
            </div>
            
            <div className="space-y-2 mb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-dark-muted">Subtotal</span>
                <span className="text-dark-text">{formatCurrency(total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-muted">Frete</span>
                <span className={`text-dark-text ${shippingCost === 0 ? 'text-neon-green' : ''}`}>
                  {shippingCost === 0 ? 'GRÁTIS' : formatCurrency(shippingCost)}
                </span>
              </div>
              {formData.paymentMethod === 'pix' && (
                <div className="flex justify-between text-neon-green">
                  <span>Desconto PIX (5%)</span>
                  <span>-{formatCurrency(finalTotal * 0.05)}</span>
                </div>
              )}
            </div>
            
            <div className="border-t border-dark-border pt-4">
              <div className="flex justify-between text-lg font-bold">
                <span className="text-dark-text">Total</span>
                <span className="text-neon-green">
                  {formatCurrency(formData.paymentMethod === 'pix' ? finalTotal * 0.95 : finalTotal)}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

