import React from 'react';
import { BookOpen, Gift, Mail, ShieldCheck, Lock, CheckCircle2, ArrowRight, Sparkles, AlertTriangle } from 'lucide-react';

interface BonusSectionProps {
  onOpenCheckout: () => void;
}

export const BonusSection: React.FC<BonusSectionProps> = ({ onOpenCheckout }) => {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white relative overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-bold uppercase tracking-wider">
            <Gift className="w-4 h-4 text-emerald-400" />
            ¡Regalo Exclusivo por Tiempo Limitado!
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
            2 Ebooks de Regalo <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-400 bg-clip-text text-transparent">Totalmente Gratis</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Al realizar tu orden hoy por solo <strong className="text-white font-bold">$8 USD</strong>, recibirás el acceso ilimitado a ArreglaTodo IA y estos 2 manuales PDF para descargar, <strong className="text-emerald-400">enviados directamente a tu correo electrónico</strong>.
          </p>
        </div>

        {/* The 2 Free Ebooks Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          
          {/* Ebook 1 */}
          <div className="bg-slate-800/90 rounded-3xl p-6 sm:p-8 border border-slate-700/80 hover:border-emerald-500/50 transition-all shadow-xl flex flex-col justify-between space-y-6 relative group">
            <div className="absolute -top-3 right-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black text-[11px] px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
              100% GRATIS (Regalo #1)
            </div>

            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center shadow-inner">
                <BookOpen className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wide block">Ebook Digital PDF</span>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white pt-1">
                  Manual de Mantenimiento Inteligente del Hogar
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Una guía práctica con el calendario de revisión periódica para prevenir fallas graves en tu casa. Aprende a alargar la vida útil de lavadoras, refrigeradores, tuberías y circuitos eléctricos antes de que se arruinen.
              </p>

              <div className="bg-slate-900/60 rounded-2xl p-4 border border-slate-700/60 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-slate-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Calendario de mantenimiento preventivo mes a mes</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Listas de chequeo para electrodomésticos y cañerías</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Secretos para ahorrar agua y electricidad en el hogar</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between text-xs">
              <span className="text-slate-400">Valor habitual: <span className="line-through">$19 USD</span></span>
              <span className="text-emerald-400 font-extrabold text-sm">$0.00 USD (Incluido)</span>
            </div>
          </div>

          {/* Ebook 2 */}
          <div className="bg-slate-800/90 rounded-3xl p-6 sm:p-8 border border-slate-700/80 hover:border-emerald-500/50 transition-all shadow-xl flex flex-col justify-between space-y-6 relative group">
            <div className="absolute -top-3 right-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black text-[11px] px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
              100% GRATIS (Regalo #2)
            </div>

            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-rose-600/20 border border-rose-500/30 text-rose-400 flex items-center justify-center shadow-inner">
                <AlertTriangle className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wide block">Ebook Digital PDF</span>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white pt-1">
                  Guía de Emergencias del Hogar
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                El protocolo de acción inmediata para situaciones de urgencia doméstica. Sabrás exactamente qué llaves cerrar y qué pasos seguir en los primeros 3 minutos de una emergencia para evitar desastres.
              </p>

              <div className="bg-slate-900/60 rounded-2xl p-4 border border-slate-700/60 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-slate-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Protocolo ante fugas masivas de agua o inundación</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Qué hacer ante olor a gas o cortes de luz repentinos</span>
                </div>
                <div className="flex items-center gap-2 text-slate-200 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Medidas de seguridad preventiva para toda la familia</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between text-xs">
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
              <span className="font-bold text-white">¡Obtén todo por solo $8 USD!</span> Acceso ilimitado + 2 Ebooks de regaló a tu correo.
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
