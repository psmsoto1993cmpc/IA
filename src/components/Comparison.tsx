import React from 'react';
import { X, Check, ShieldCheck, ArrowRight, Zap, AlertTriangle, Clock } from 'lucide-react';

interface ComparisonProps {
  onOpenCheckout: () => void;
}

export const Comparison: React.FC<ComparisonProps> = ({ onOpenCheckout }) => {
  return (
    <section id="comparacion" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
            Comparativa Directa
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900 tracking-tight">
            La decisión inteligente para tu <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Hogar y Bolsillo</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg font-normal">
            Compara la forma tradicional y frustrante de buscar tutoriales sueltos frente al método guiado por Inteligencia Artificial.
          </p>
        </div>

        {/* Side-by-Side Comparison Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          
          {/* Card: Sin ArreglaTodo IA */}
          <div className="bg-rose-50/40 rounded-3xl p-6 sm:p-8 border border-rose-200/80 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-rose-200/60 mb-6">
                <div>
                  <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block">Método Tradicional</span>
                  <h3 className="font-heading font-extrabold text-2xl text-slate-900 mt-1">Sin ArreglaTodo IA</h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-rose-100 border border-rose-200 flex items-center justify-center text-rose-600">
                  <AlertTriangle className="w-6 h-6" />
                </div>
              </div>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <X className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 text-sm sm:text-base">Pierdes tiempo buscando videos</span>
                    <p className="text-xs text-slate-600 mt-0.5">Miras videos de 20 minutos desactualizados sin saber si aplican a tu modelo específico.</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <X className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 text-sm sm:text-base">No sabes cuál solución sirve</span>
                    <p className="text-xs text-slate-600 mt-0.5">Múltiples foros con opiniones contradictorias que causan confusión e inseguridad.</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <X className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 text-sm sm:text-base">Puedes cometer errores costosos</span>
                    <p className="text-xs text-slate-600 mt-0.5">Riesgo de romper piezas frágiles o provocar cortocircuitos peligrosos.</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <X className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 text-sm sm:text-base">Gasto excesivo en técnicos</span>
                    <p className="text-xs text-slate-600 mt-0.5">Pagas desde $150 USD a $350 USD por fallas sencillas que podías solucionar tú mismo.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-rose-200/60 text-center">
              <span className="text-xs font-semibold text-rose-700 bg-rose-100 px-3 py-1.5 rounded-full inline-block">
                Frustración, demoras y altos costos
              </span>
            </div>
          </div>

          {/* Card: Con ArreglaTodo IA */}
          <div className="relative bg-gradient-to-b from-blue-900 via-slate-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-blue-500/80 flex flex-col justify-between overflow-hidden">
            
            {/* Top Recommended Tag */}
            <div className="absolute top-0 right-0 bg-gradient-to-l from-emerald-500 to-blue-600 text-white text-[11px] font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-bl-2xl shadow-md">
              RECOMENDADO 🌟
            </div>

            <div>
              <div className="flex items-center justify-between pb-6 border-b border-slate-800 mb-6">
                <div>
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">Método Inteligente</span>
                  <h3 className="font-heading font-extrabold text-2xl text-white mt-1">Con ArreglaTodo IA</h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-blue-600/30 border border-blue-400/40 flex items-center justify-center text-blue-400 shadow-md">
                  <Zap className="w-6 h-6 fill-blue-400" />
                </div>
              </div>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-white text-sm sm:text-base">Diagnóstico inteligente</span>
                    <p className="text-xs text-slate-300 mt-0.5">Analiza el síntoma o fotografía exacta en segundos con precisión técnica.</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-white text-sm sm:text-base">Instrucciones claras</span>
                    <p className="text-xs text-slate-300 mt-0.5">Guía paso a paso en lenguaje cotidiano con lista de verificación interactiva.</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-white text-sm sm:text-base">Ahorro de dinero</span>
                    <p className="text-xs text-slate-300 mt-0.5">Sálvate de cobros inflados y reutiliza herramientas sencillas que ya tienes.</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-white text-sm sm:text-base">Más seguridad</span>
                    <p className="text-xs text-slate-300 mt-0.5">Alertas proactivas de voltaje, presión y corte de fuentes antes de empezar.</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-white text-sm sm:text-base">Solución en minutos</span>
                    <p className="text-xs text-slate-300 mt-0.5">Resuelve el problema hoy mismo desde tu teléfono sin esperar días a un técnico.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800">
              <button
                onClick={onOpenCheckout}
                className="w-full py-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>🚀 Cambiar a ArreglaTodo IA Ahora</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
