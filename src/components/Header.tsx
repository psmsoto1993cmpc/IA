import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sparkles, Image as ImageIcon, Gift } from 'lucide-react';
import appLogo from '../assets/images/app_logo_1784837719756.jpg';

interface HeaderProps {
  onOpenFreeTrial: () => void;
  onOpenCheckout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenFreeTrial, onOpenCheckout }) => {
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
      <div className="bg-gradient-to-r from-emerald-700 via-blue-700 to-indigo-700 text-white text-xs md:text-sm font-medium py-2 px-4 text-center flex items-center justify-center gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1 bg-emerald-400/20 text-emerald-200 border border-emerald-400/40 px-2 py-0.5 rounded-full text-[10px] md:text-xs font-extrabold uppercase tracking-wide">
          <Gift className="w-3 h-3 text-emerald-300" />
          PRUEBA GRATIS 24H
        </span>
        <span>¡Prueba la aplicación <strong>GRATIS por 24 Horas</strong> sin ningún cobro, solo ingresando tu correo!</span>
        <button 
          onClick={onOpenFreeTrial} 
          className="inline-flex items-center gap-1 text-yellow-300 font-extrabold underline hover:text-white transition-colors ml-1 cursor-pointer"
        >
          Probar Gratis Ahora <ArrowRight className="w-3 h-3" />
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
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs xl:text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTA Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={onOpenFreeTrial}
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300/80 transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Gift className="w-4 h-4 text-emerald-600" />
              <span>Prueba Gratis 24H</span>
            </button>

            <button
              onClick={onOpenCheckout}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-md shadow-blue-600/30 hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>🚀 Comprar ($8 USD)</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex sm:hidden items-center gap-1.5">
            <button
              onClick={onOpenFreeTrial}
              className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-emerald-900 bg-emerald-100 border border-emerald-300"
            >
              🎁 Prueba 24H
            </button>
            <button
              onClick={onOpenCheckout}
              className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-white bg-blue-600 shadow-sm"
            >
              Comprar
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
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
                  onOpenFreeTrial();
                }}
                className="w-full py-3 rounded-xl text-sm font-bold text-emerald-800 bg-emerald-50 border border-emerald-300 flex items-center justify-center gap-2"
              >
                <Gift className="w-4 h-4 text-emerald-600" />
                🎁 Probar Gratis 24 Horas (Solo Correo)
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCheckout();
                }}
                className="w-full py-3.5 rounded-xl text-sm font-bold text-white bg-blue-600 shadow-md shadow-blue-500/25 flex items-center justify-center gap-2"
              >
                🚀 Comprar de por Vida por $8 USD
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

