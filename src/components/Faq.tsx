import React, { useState } from 'react';
import { FAQS_DATA } from '../data/mockData';
import { ChevronDown, HelpCircle, MessageCircle, Gift } from 'lucide-react';

interface FaqProps {
  onOpenCheckout: () => void;
  onOpenFreeTrial?: () => void;
}

export const Faq: React.FC<FaqProps> = ({ onOpenCheckout, onOpenFreeTrial }) => {
  const [openId, setOpenId] = useState<string | null>(FAQS_DATA[0].id);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 bg-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
            Resuelve tus Dudas
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900 tracking-tight">
            Preguntas <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Frecuentes</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg font-normal">
            Todo lo que necesitas saber antes de empezar a reparar con ArreglaTodo IA.
          </p>
        </div>

        {/* Animated Accordion List */}
        <div className="space-y-4">
          {FAQS_DATA.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-blue-50/40 border-blue-300 shadow-md'
                    : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-xs'
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="font-heading font-bold text-base sm:text-lg text-slate-900 flex items-center gap-3">
                    <HelpCircle className={`w-5 h-5 shrink-0 transition-colors ${isOpen ? 'text-blue-600' : 'text-slate-400'}`} />
                    <span>{faq.question}</span>
                  </span>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'bg-blue-600 text-white rotate-180' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 text-slate-600 text-sm leading-relaxed border-t border-blue-100/60 pt-4 animate-in fade-in duration-200 space-y-3">
                    <p className="pl-8">{faq.answer}</p>
                    {faq.id === 'faq-free-trial-24h' && onOpenFreeTrial && (
                      <div className="pl-8 pt-1">
                        <button
                          onClick={onOpenFreeTrial}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-emerald-950 bg-emerald-100 border border-emerald-300 hover:bg-emerald-200 transition-colors cursor-pointer"
                        >
                          <Gift className="w-4 h-4 text-emerald-700" />
                          <span>🚀 Probar Gratis 24 Horas Ahora (https://arreglatodoia.base44.app)</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support CTA Footer */}
        <div className="mt-12 text-center bg-blue-50/60 rounded-2xl p-6 border border-blue-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-left">
            <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div className="space-y-0.5">
              <p className="font-bold text-slate-900 text-sm">¿Tienes alguna duda o consulta adicional?</p>
              <p className="text-xs text-slate-600">
                Escríbenos directamente a nuestro correo oficial: {' '}
                <a 
                  href="mailto:soporte.arreglatodoia@gmail.com" 
                  className="font-extrabold text-blue-700 hover:underline inline-flex items-center gap-1"
                >
                  soporte.arreglatodoia@gmail.com
                </a>
              </p>
            </div>
          </div>

          <a
            href="mailto:soporte.arreglatodoia@gmail.com"
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-blue-700 bg-white border border-blue-300 hover:bg-blue-100 transition-colors shadow-2xs shrink-0 cursor-pointer flex items-center gap-1.5"
          >
            ✉️ Contactar a Soporte
          </a>
        </div>

      </div>
    </section>
  );
};

