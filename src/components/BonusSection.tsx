import React from 'react';
import { Gift, Mail, ShieldCheck, Lock, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import bono1Cover from '../assets/images/ebook_bono1_cover_1784908207651.jpg';
import bono2Cover from '../assets/images/ebook_bono2_cover_1784908223499.jpg';
import comboBanner from '../assets/images/ebooks_combo_banner_1784908193726.jpg';

interface BonusSectionProps {
  onOpenCheckout: () => void;
}

export const BonusSection: React.FC<BonusSectionProps> = ({ onOpenCheckout }) => {
  return (
    <section id="regalos-bonos" className="py-16 sm:py-24 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white relative overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-bold uppercase tracking-wider">
            <Gift className="w-4 h-4 text-emerald-400" />
            ¡Regalo Exclusivo Incluido con tu Compra!
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
            2 Ebooks Digitales de Regalo <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-400 bg-clip-text text-transparent">Totalmente Gratis</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Al realizar tu orden hoy por solo <strong className="text-white font-bold">$8 USD</strong>, recibirás el acceso ilimitado a ArreglaTodo IA y estos 2 manuales en PDF, <strong className="text-emerald-400">enviados directamente a tu correo electrónico</strong>.
          </p>
        </div>

        {/* Combo Banner Showcase Image */}
        <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl shadow-emerald-950/40 relative group">
          <img 
            src={comboBanner} 
            alt="Portadas 3D Ebooks de Regalo - Kit de Emergencia y Plan Familiar"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-cover transform group-hover:scale-[1.01] transition-transform duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block">Incluidos 100% Gratis en Tu Compra</span>
              <p className="text-sm text-slate-200 font-semibold">Valor regular: <span className="line-through text-slate-400">$38 USD</span> — Hoy: <strong className="text-emerald-400">$0.00 USD</strong></p>
            </div>
            <button
              onClick={onOpenCheckout}
              className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-lg cursor-pointer shrink-0"
            >
              Reclamar Mis 2 Ebooks Gratis
            </button>
          </div>
        </div>

        {/* The 2 Free Ebooks Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          
          {/* Ebook 1 - Kit de Emergencia */}
          <div className="bg-slate-800/90 rounded-3xl p-6 sm:p-8 border border-slate-700/80 hover:border-red-500/50 transition-all shadow-xl flex flex-col justify-between space-y-6 relative group">
            <div className="absolute -top-3 right-6 bg-gradient-to-r from-red-600 to-rose-600 text-white font-black text-[11px] px-3.5 py-1 rounded-full uppercase tracking-wider shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              BONO 1 • 100% GRATIS
            </div>

            <div className="space-y-5">
              <div className="flex gap-5 items-start">
                {/* 3D Book Cover Thumbnail */}
                <div className="w-28 sm:w-32 shrink-0 rounded-xl overflow-hidden border border-red-500/30 shadow-lg bg-slate-950 group-hover:scale-105 transition-transform duration-300">
                  <img 
                    src={bono1Cover} 
                    alt="Portada Ebook Kit de Emergencia" 
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover"
                  />
                </div>

                <div className="space-y-1.5 flex-1">
                  <span className="text-[11px] font-extrabold text-red-400 uppercase tracking-wider block">Manual Digital PDF</span>
                  <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white leading-tight">
                    KIT DE EMERGENCIA: Guía Práctica para Tu Hogar
                  </h3>
                  <p className="text-[11px] text-red-300 font-bold uppercase tracking-wide">
                    Preparados Hoy, Seguros Siempre
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Aprende qué incluir, dónde conseguir y cómo organizar tu kit de emergencia en casa. Incluye la lista de verificación completa para agua, alimentos, botiquín de primeros auxilios, iluminación, herramientas y documentos vitales.
              </p>

              <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-700/60 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-slate-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Qué incluir y dónde conseguir cada elemento del kit</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Lista de verificación printable para tu hogar</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Mantenimiento y control periódico de insumos</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs">
              <span className="text-slate-400">Valor habitual: <span className="line-through">$19 USD</span></span>
              <span className="text-emerald-400 font-extrabold text-sm">$0.00 USD (Incluido)</span>
            </div>
          </div>

          {/* Ebook 2 - Plan Familiar de Emergencias */}
          <div className="bg-slate-800/90 rounded-3xl p-6 sm:p-8 border border-slate-700/80 hover:border-emerald-500/50 transition-all shadow-xl flex flex-col justify-between space-y-6 relative group">
            <div className="absolute -top-3 right-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-black text-[11px] px-3.5 py-1 rounded-full uppercase tracking-wider shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              BONO 2 • 100% GRATIS
            </div>

            <div className="space-y-5">
              <div className="flex gap-5 items-start">
                {/* 3D Book Cover Thumbnail */}
                <div className="w-28 sm:w-32 shrink-0 rounded-xl overflow-hidden border border-emerald-500/30 shadow-lg bg-slate-950 group-hover:scale-105 transition-transform duration-300">
                  <img 
                    src={bono2Cover} 
                    alt="Portada Ebook Plan Familiar de Emergencias" 
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover"
                  />
                </div>

                <div className="space-y-1.5 flex-1">
                  <span className="text-[11px] font-extrabold text-emerald-400 uppercase tracking-wider block">Manual Digital PDF</span>
                  <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white leading-tight">
                    PLAN FAMILIAR DE EMERGENCIAS
                  </h3>
                  <p className="text-[11px] text-emerald-300 font-bold uppercase tracking-wide">
                    Organícense, Comuniquen, Protéjanse
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Establece la asignación de roles, rutas de evacuación, puntos de encuentro y contactos de urgencia. Garantiza que todos los miembros de tu familia sepan exactamente qué hacer ante imprevistos.
              </p>

              <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-700/60 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-slate-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Roles, responsabilidades y mapa de rutas de evacuación</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Puntos de encuentro y tarjeta de contactos importantes</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Guía para simulacros y preparación familiar activa</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs">
              <span className="text-slate-400">Valor habitual: <span className="line-through">$19 USD</span></span>
              <span className="text-emerald-400 font-extrabold text-sm">$0.00 USD (Incluido)</span>
            </div>
          </div>

        </div>

        {/* Email Delivery & 100% Money-Back Guarantee Banner */}
        <div className="bg-gradient-to-r from-blue-900/60 via-slate-800 to-emerald-900/60 border border-slate-700 rounded-3xl p-6 sm:p-8 max-w-4xl mx-auto space-y-6">
          <div className="grid sm:grid-cols-3 gap-6 text-center sm:text-left">
            
            {/* Direct Email Delivery */}
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center mx-auto sm:mx-0">
                <Mail className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white text-sm">Envío Directo a tu Correo</h4>
              <p className="text-xs text-slate-300 leading-normal">
                Todo tu acceso a la app y los 2 ebooks de regalo llegarán inmediatamente a tu casilla de correo electrónico tras la compra.
              </p>
            </div>

            {/* 100% Secure Payment */}
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto sm:mx-0">
                <Lock className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white text-sm">Forma de Pago 100% Segura</h4>
              <p className="text-xs text-slate-300 leading-normal">
                Transacción encriptada con tecnología SSL de 256 bits. Aceptamos tarjetas de crédito, débito y PayPal.
              </p>
            </div>

            {/* 100% Money Back Guarantee */}
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center mx-auto sm:mx-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white text-sm">Garantía del 100% de Devolución</h4>
              <p className="text-xs text-slate-300 leading-normal">
                Si el producto no te gusta o sientes que no superó tus expectativas, te devolvemos el 100% de tu dinero sin preguntas.
              </p>
            </div>

          </div>

          <div className="pt-4 border-t border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-300 text-center sm:text-left">
              <span className="font-bold text-white">¡Obtén todo por solo $8 USD!</span> Acceso ilimitado + 2 Ebooks de regalo a tu correo.
            </div>

            <button
              onClick={onOpenCheckout}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm shadow-lg hover:shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <span>🚀 Obtener $8 USD + 2 Regalos</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
