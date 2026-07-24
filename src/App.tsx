import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { AppScreenshowcase } from './components/AppScreenshowcase';
import { Categories } from './components/Categories';
import { Comparison } from './components/Comparison';
import { Testimonials } from './components/Testimonials';
import { Faq } from './components/Faq';
import { BonusSection } from './components/BonusSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { DemoModal } from './components/DemoModal';
import { CheckoutModal } from './components/CheckoutModal';

export default function App() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedCategoryForDemo, setSelectedCategoryForDemo] = useState('General');

  const handleOpenDemo = (category?: string) => {
    if (category) {
      setSelectedCategoryForDemo(category);
    }
    setIsDemoOpen(true);
  };

  const HOTMART_CHECKOUT_URL = 'https://pay.hotmart.com/Q106861218I?off=d5843dyq';

  const handleOpenCheckout = () => {
    window.location.href = HOTMART_CHECKOUT_URL;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans selection:bg-blue-600 selection:text-white flex flex-col">
      {/* Sticky Header with Navigation */}
      <Header
        onOpenDemo={() => handleOpenDemo()}
        onOpenCheckout={handleOpenCheckout}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onOpenDemo={() => handleOpenDemo()}
          onOpenCheckout={handleOpenCheckout}
        />

        {/* Section 2: ¿Por qué elegir ArreglaTodo IA? */}
        <Features onOpenDemo={() => handleOpenDemo()} />

        {/* Section 3: Cómo funciona */}
        <HowItWorks onOpenDemo={() => handleOpenDemo()} />

        {/* Section 4: 2 Ebooks de regalo (Bonus Exclusivos + Portadas 3D) */}
        <BonusSection onOpenCheckout={handleOpenCheckout} />

        {/* Section 5: Imágenes grandes / Galería interactiva de la app */}
        <AppScreenshowcase onOpenDemo={() => handleOpenDemo()} />

        {/* Section 6: Categorías disponibles */}
        <Categories
          onOpenDemoCategory={(cat) => handleOpenDemo(cat)}
        />

        {/* Section 7: Comparación */}
        <Comparison onOpenCheckout={handleOpenCheckout} />

        {/* Section 8: Testimonios */}
        <Testimonials />

        {/* Section 9: Preguntas frecuentes */}
        <Faq onOpenCheckout={handleOpenCheckout} />

        {/* Section 10: Gran llamada a la acción */}
        <CtaSection onOpenCheckout={handleOpenCheckout} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals */}
      <DemoModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
        onOpenCheckout={handleOpenCheckout}
        initialCategory={selectedCategoryForDemo}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </div>
  );
}
