import React from 'react';
import { ArrowRight, ShieldCheck, Sparkles, CheckCircle2, Lock, Gift } from 'lucide-react';

interface CtaSectionProps {
  onOpenCheckout: () => void;
  onOpenFreeTrial: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenCheckout, onOpenFreeTrial }) => {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden bg-slate-900 text-white">
      {/* Decorative Glow Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        
        {/* Top Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs sm:text-sm font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          Oportunidad Única — Acceso de Por Vida
        </div>

        {/* Giant Headline */}
        <h2 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.1] max-w-4xl mx-auto">
          Empieza hoy mismo a reparar con{' '}
          <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400 bg-clip-text text-transparent">
            inteligencia
          </span>.
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-slate-300 font-normal max-w-2xl mx-auto leading-relaxed">
          Únete a miles de familias en toda Latinoamérica que ya no gastan una fortuna en visitas técnicas. Obtén el control total de tus reparaciones hoy mismo.
        </p>

        {/* Free Trial Banner in CTA */}
        <div className="max-w-md mx-auto bg-gradient-to-r from-emerald-950/90 to-teal-950/90 border border-emerald-500/40 rounded-2xl p-4 text-left flex items-center justify-between gap-3 shadow-lg">
          <div className="space-y-0.5">
            <span className="text-xs font-extrabold text-yellow-300 uppercase tracking-wide flex items-center gap-1">
              <Gift className="w-3.5 h-3.5 text-yellow-300" />
              Prueba Gratis por 24 Horas
            </span>
            <p className="text-xs text-emerald-200">
              Sin cobro ni tarjeta. Solo con tu correo.
            </p>
          </div>
          <button
            onClick={onOpenFreeTrial}
            className="px-4 py-2 rounded-xl text-xs font-extrabold text-slate-950 bg-yellow-400 hover:bg-yellow-300 transition-colors shrink-0 cursor-pointer shadow-md"
          >
            Probar Gratis →
          </button>
        </div>

        {/* Offer Box */}
        <div className="max-w-md mx-auto bg-slate-800/80 rounded-3xl p-6 sm:p-8 border border-slate-700/80 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-700/80">
            <div className="text-left">
              <span className="text-xs text-slate-400 block uppercase font-medium">Precio Regular</span>
              <span className="text-lg text-slate-500 line-through font-bold">$29 USD</span>
            </div>
            <div className="text-right">
              <span className="text-xs text-emerald-400 font-bold block uppercase">Lanzamiento Latinoamérica</span>
              <span className="text-3xl sm:text-4xl font-extrabold text-white">$8 <span className="text-sm font-normal text-slate-400">USD</span></span>
            </div>
          </div>

          <ul className="space-y-2.5 text-left text-xs sm:text-sm text-slate-200">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Acceso ilimitado de por vida (Pago único de $8 USD)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span><strong>Envío directo a tu correo electrónico</strong> al instante</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>🎁 <strong>Ebook Gratis #1:</strong> Kit de Emergencia - Guía Práctica para Tu Hogar</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>🎁 <strong>Ebook Gratis #2:</strong> Plan Familiar de Emergencias</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Diagnósticos con IA ilimitados + Escáner de Fotos</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>🔄 <strong>Actualizaciones constantes de IA:</strong> Nuevas funciones y guías de por vida sin cargos futuros</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Forma de pago 100% segura + Garantía del 100% de devolución</span>
            </li>
          </ul>

          {/* Huge Main CTA Button */}
          <button
            onClick={onOpenCheckout}
            className="w-full py-4 sm:py-5 rounded-2xl text-base sm:text-xl font-extrabold text-white bg-gradient-to-r from-blue-600 via-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-xl shadow-blue-600/40 hover:shadow-2xl hover:scale-[1.02] active:scale-100 transition-all flex items-center justify-center gap-3 cursor-pointer"
          >
            <span>🚀 Comprar por $8 USD</span>
            <ArrowRight className="w-6 h-6" />
          </button>

          <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1">
            <Lock className="w-3 h-3 text-slate-400" />
            Pago 100% Seguro con Encriptación SSL de 256 bits
          </p>
        </div>

        {/* Satisfaction Guarantee Seal */}
        <div className="pt-6 max-w-xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 bg-slate-800/40 border border-slate-700/60 rounded-2xl p-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div className="text-center sm:text-left">
            <h4 className="font-heading font-bold text-white text-base">Garantía del 100% de Devolución de tu Dinero</h4>
            <p className="text-xs text-slate-300 mt-0.5">
              Prueba ArreglaTodo IA sin ningún riesgo. Si no te gusta el producto por cualquier motivo, te devolvemos el 100% de tu dinero de manera inmediata y sin preguntas.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

