'use client';

import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Produtos': [
      { name: 'Smartphones', href: '/?category=smartphones' },
      { name: 'Laptops', href: '/?category=laptops' },
      { name: 'Gaming', href: '/?category=gaming' },
      { name: 'Áudio', href: '/?category=audio' },
      { name: 'Tablets', href: '/?category=tablets' },
    ],
    'Atendimento': [
      { name: 'Central de Ajuda', href: '/ajuda' },
      { name: 'Fale Conosco', href: '/contato' },
      { name: 'Política de Troca', href: '/trocas' },
      { name: 'Garantia', href: '/garantia' },
      { name: 'Rastreamento', href: '/rastreamento' },
    ],
    'Empresa': [
      { name: 'Sobre Nós', href: '/sobre' },
      { name: 'Trabalhe Conosco', href: '/carreiras' },
      { name: 'Imprensa', href: '/imprensa' },
      { name: 'Investidores', href: '/investidores' },
      { name: 'Sustentabilidade', href: '/sustentabilidade' },
    ],
    'Legal': [
      { name: 'Termos de Uso', href: '/termos' },
      { name: 'Política de Privacidade', href: '/privacidade' },
      { name: 'Cookies', href: '/cookies' },
      { name: 'LGPD', href: '/lgpd' },
      { name: 'Condições de Venda', href: '/condicoes' },
    ],
  };

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
    { name: 'YouTube', icon: Youtube, href: '#' },
  ];

  return (
    <footer className="bg-dark-card border-t border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-neon-purple to-neon-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">Z</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent">
                Zanvexis
              </span>
            </Link>
            
            <p className="text-dark-muted mb-6 text-sm leading-relaxed">
              Sua loja de tecnologia com os melhores gadgets, eletrônicos e acessórios tech. 
              Qualidade, inovação e preços competitivos.
            </p>

            {/* Contact Info */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2 text-dark-muted">
                <Mail size={16} />
                <span>contato@zanvexis.com</span>
              </div>
              <div className="flex items-center space-x-2 text-dark-muted">
                <Phone size={16} />
                <span>(11) 4002-8922</span>
              </div>
              <div className="flex items-center space-x-2 text-dark-muted">
                <MapPin size={16} />
                <span>São Paulo, SP - Brasil</span>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="lg:col-span-1">
              <h3 className="text-dark-text font-semibold mb-4">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="text-dark-muted hover:text-neon-purple transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="py-8 border-t border-dark-border">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div>
              <h3 className="text-dark-text font-semibold mb-2">
                Receba nossas ofertas exclusivas
              </h3>
              <p className="text-dark-muted text-sm">
                Cadastre-se e seja o primeiro a saber sobre promoções e lançamentos.
              </p>
            </div>
            
            <div className="flex space-x-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="Seu e-mail"
                className="flex-1 md:w-64 bg-dark-bg border border-dark-border rounded-lg px-4 py-3 text-dark-text placeholder-dark-muted focus:border-neon-purple focus:outline-none focus:ring-2 focus:ring-neon-purple/20 transition-all duration-300"
              />
              <button className="bg-gradient-to-r from-neon-purple to-neon-blue text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-neon-purple/50">
                Inscrever
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-dark-border flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-6">
            <p className="text-dark-muted text-sm">
              © {currentYear} Zanvexis Tech Store. Todos os direitos reservados.
            </p>
            <div className="flex items-center space-x-4 text-xs text-dark-muted">
              <span>CNPJ: 12.345.678/0001-90</span>
              <span>|</span>
              <span>Razão Social: Zanvexis Tecnologia LTDA</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  className="p-2 text-dark-muted hover:text-neon-purple transition-colors rounded-lg hover:bg-dark-bg"
                  aria-label={social.name}
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Security Badges */}
        <div className="py-4 border-t border-dark-border">
          <div className="flex flex-wrap items-center justify-center space-x-8 text-xs text-dark-muted">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-neon-green/20 rounded flex items-center justify-center">
                <span className="text-neon-green font-bold">✓</span>
              </div>
              <span>Site Seguro</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-neon-blue/20 rounded flex items-center justify-center">
                <span className="text-neon-blue font-bold">🛡</span>
              </div>
              <span>SSL Certificado</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-neon-purple/20 rounded flex items-center justify-center">
                <span className="text-neon-purple font-bold">⚡</span>
              </div>
              <span>Entrega Rápida</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

