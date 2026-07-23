import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Lock, Sparkles, CreditCard, ArrowRight, Star } from 'lucide-react';
import confetti from 'canvas-confetti';
import appLogo from '../assets/images/app_logo_1784837719756.jpg';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const [purchased, setPurchased] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  if (!isOpen) return null;

  const handleConfirmPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setPurchased(true);

      // Trigger Confetti Celebration!
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.warn('Confetti error:', err);
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-lg max-h-[92vh] overflow-y-auto border border-slate-200 shadow-2xl relative my-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors z-10 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!purchased ? (
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Header */}
            <div className="text-center space-y-3">
              <img 
                src={appLogo} 
                alt="ArreglaTodo IA Logo" 
                className="w-16 h-16 rounded-2xl mx-auto border border-blue-100 shadow-md object-cover"
                referrerPolicy="no-referrer"
              />

              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600 fill-blue-600" />
                  Acceso Instantáneo • Toda Latinoamérica
                </span>

                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 pt-1">
                  ArreglaTodo <span className="text-blue-600">IA</span>
                </h3>

                <p className="text-xs sm:text-sm text-slate-600">
                  Completa tu pedido seguro para obtener acceso inmediato de por vida a más de 5,000 guías y el motor neuronal de diagnóstico.
                </p>
              </div>
            </div>

            {/* Price Badge */}
            <div className="bg-gradient-to-r from-blue-50 via-emerald-50 to-indigo-50 p-4 rounded-2xl border border-blue-100 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-500 font-semibold block uppercase">Oferta Latinoamérica — Pago Único</span>
                <span className="font-heading font-extrabold text-3xl text-slate-900">$8 <span className="text-sm font-bold text-blue-600">USD</span></span>
                <span className="text-[10px] text-slate-500 block">Antes $29 USD — Ahorras $21 USD (Acceso de Por Vida)</span>
              </div>
              <span className="bg-emerald-600 text-white font-extrabold text-xs px-3 py-1.5 rounded-xl shadow-xs text-center">
                ¡Sin mensualidades!
              </span>
            </div>

            {/* Form */}
            <form onSubmit={handleConfirmPurchase} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase block mb-1">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Carlos Mendoza"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 uppercase block mb-1">
                  Correo Electrónico (Donde recibirás el acceso)
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 uppercase block mb-1">
                  Método de Pago Seguro
                </label>
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <div className="border-2 border-blue-600 bg-blue-50/50 p-3 rounded-xl flex items-center justify-center gap-2 font-bold text-xs text-blue-700">
                    <CreditCard className="w-4 h-4" />
                    <span>Tarjeta de Crédito / Débito</span>
                  </div>
                  <div className="border border-slate-200 p-3 rounded-xl flex items-center justify-center gap-2 font-bold text-xs text-slate-600">
                    <span>PayPal / Apple Pay</span>
                  </div>
                </div>

                <input
                  type="text"
                  readOnly
                  value="•••• •••• •••• 4242 (Simulación de Checkout Seguro)"
                  className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-500 font-mono"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-2xl text-base font-extrabold text-white bg-gradient-to-r from-blue-600 via-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-xl shadow-blue-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span>Procesando pedido seguro...</span>
                ) : (
                  <>
                    <span>🚀 Confirmar Pedido de $8 USD</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            {/* Guarantee Footer */}
            <div className="pt-2 text-center space-y-2 border-t border-slate-100">
              <div className="flex items-center justify-center gap-1.5 text-emerald-600 text-xs font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Garantía de Devolución de 30 Días Garantizada</span>
              </div>
              <p className="text-[11px] text-slate-500">
                Pagos encriptados con seguridad bancaria de 256-bit SSL. Sin renovaciones automáticas.
              </p>
            </div>

          </div>
        ) : (
          /* Confirmation State */
          <div className="p-8 text-center space-y-5 my-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="font-heading font-extrabold text-2xl text-slate-900">
              ¡Felicidades, {name || 'Usuario'}! 🎉
            </h3>

            <p className="text-sm text-slate-600 max-w-sm mx-auto">
              Tu acceso de por vida a <strong className="text-slate-900">ArreglaTodo IA</strong> ha sido activado correctamente.
            </p>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Usuario:</span>
                <span className="font-bold text-slate-900">{email || 'tu@email.com'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Plan:</span>
                <span className="font-bold text-blue-600">Acceso VIP de Por Vida</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total Pagado:</span>
                <span className="font-bold text-emerald-600">$8.00 USD</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3.5 rounded-2xl bg-blue-600 text-white font-bold text-sm shadow-md"
            >
              Comenzar a usar ArreglaTodo IA Ahora
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
