import React from 'react';
import { TESTIMONIALS_DATA } from '../data/mockData';
import { Star, ShieldCheck, Quote, CheckCircle2 } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonios" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-100/70 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider">
            Testimonios Verificados
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900 tracking-tight">
            Lo que dicen nuestros <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Usuarios Reales</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg font-normal">
            Historias verdaderas de personas que han ahorrado miles de dólares y han recuperado la tranquilidad en sus hogares.
          </p>
        </div>

        {/* 6 Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Top Rating & Saved Badge */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-full">
                    {item.savedAmount}
                  </span>
                </div>

                {/* Quote comment */}
                <p className="text-slate-700 text-sm leading-relaxed mb-6 italic relative">
                  "{item.comment}"
                </p>
              </div>

              {/* User Profile Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-blue-100 shadow-xs"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-heading font-bold text-slate-900 text-sm">
                        {item.name}
                      </h4>
                      {item.verified && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 fill-blue-100 shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 font-medium">
                      {item.role}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block font-medium">Reparación:</span>
                  <span className="text-[11px] font-bold text-blue-600">{item.repairTag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global Rating Stats Bar */}
        <div className="mt-14 max-w-4xl mx-auto bg-white rounded-2xl p-6 border border-slate-200/90 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl font-heading">
              4.9
            </div>
            <div>
              <p className="font-heading font-bold text-slate-900 text-base">Satisfacción del 99.4% en todo el mundo</p>
              <p className="text-xs text-slate-500">Basado en más de 12,500 valoraciones verificadas de clientes</p>
            </div>
          </div>

          <div className="flex items-center gap-1 text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400" />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
