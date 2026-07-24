import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Play, Sparkles } from 'lucide-react';
import appLogo from '../assets/images/app_logo_1784837719756.jpg';

interface HeaderProps {
  onOpenDemo: () => void;
  onOpenCheckout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenDemo, onOpenCheckout }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ventajas', href: '#caracteristicas' },
    { name: 'Cómo Funciona', href: '#como-funciona' },
    { name: '2 Ebooks Gratis', href: '#regalos-bonos' },
    { name: 'Pantallas', href: '#pantallas' },
    { name: 'Categorías', href: '#categorias' },
    { name: 'Comparativa', href: '#comparacion' },
    { name: 'Testimonios', href: '#testimonios' },
    { name: 'Preguntas Frecuentes', href: '#faq' },
  ];

  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white text-xs md:text-sm font-medium py-2 px-4 text-center flex items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1 bg-white/20 text-white px-2 py-0.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wide">
          <Sparkles className="w-3 h-3 text-yellow-300 fill-yellow-300" />
          OFERTA LATINOAMÉRICA
        </span>
        <span>Acceso de por vida a <strong>ArreglaTodo IA</strong> por solo <strong>$8 USD</strong> (Pago único sin mensualidades)</span>
        <button 
          onClick={onOpenCheckout} 
          className="hidden md:inline-flex items-center gap-1 text-yellow-300 font-semibold underline hover:text-white transition-colors ml-2 cursor-pointer"
        >
          Aprovechar oferta <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Main Navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-2.5'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <img
              src={appLogo}
              alt="ArreglaTodo IA Logo"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl shadow-md border border-blue-100 object-cover group-hover:scale-105 transition-transform"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight flex items-center gap-1">
                ArreglaTodo <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">IA</span>
              </span>
              <span className="text-[10px] font-medium text-slate-500 tracking-tight -mt-0.5">
                Tu asistente inteligente
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenDemo}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 hover:text-slate-900 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-slate-700 text-slate-700" />
              <span>Probar Demo</span>
            </button>

            <button
              onClick={onOpenCheckout}
              className="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-md shadow-blue-600/30 hover:shadow-lg hover:shadow-blue-600/40 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>🚀 Comprar ahora</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onOpenCheckout}
              className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-blue-600 shadow-sm"
            >
              Comprar
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 px-4 pt-3 pb-6 mt-2 shadow-xl space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDemo();
                }}
                className="w-full py-3 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-slate-700" />
                Ver demostración
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCheckout();
                }}
                className="w-full py-3.5 rounded-xl text-sm font-bold text-white bg-blue-600 shadow-md shadow-blue-500/25 flex items-center justify-center gap-2"
              >
                🚀 Comprar ahora
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
