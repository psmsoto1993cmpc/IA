import React, { useState } from 'react';
import { Play, Sparkles, Star, ShieldCheck, ArrowRight, Zap, Camera, CheckCircle2, Bot, Wrench, Search, RefreshCw, Gift, Mail } from 'lucide-react';
import appLogo from '../assets/images/app_logo_1784837719756.jpg';

interface HeroProps {
  onOpenFreeTrial: () => void;
  onOpenCheckout: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenFreeTrial, onOpenCheckout }) => {
  const [sampleQuery, setSampleQuery] = useState('Mi lavadora no centrifuga y hace ruido al escurrir');
  const [analyzing, setAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const samplePresets = [
    '⚡ Fuga bajo el lavabo',
    '🚗 Luz Check Engine en auto',
    '📱 Smart TV parpadea',
    '❄️ Refrigerador no enfría abajo'
  ];

  const handleSimulateInHero = (preset?: string) => {
    const textToAnalyze = preset || sampleQuery;
    if (preset) setSampleQuery(preset);
    setAnalyzing(true);
    setShowResult(false);
    setTimeout(() => {
      setAnalyzing(false);
      setShowResult(true);
    }, 1200);
  };

  return (
    <section className="relative pt-6 pb-16 md:pt-12 md:pb-24 overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-white to-[#F1F5F9]">
      {/* Background Decorative Glow Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          
          {/* Main App Logo Display */}
          <div 
            onClick={onOpenFreeTrial}
            className="inline-flex items-center gap-3.5 p-2.5 pr-6 bg-white rounded-2xl border border-emerald-100 shadow-lg shadow-emerald-500/10 hover:shadow-xl hover:scale-105 transition-all cursor-pointer group"
          >
            <img 
              src={appLogo} 
              alt="ArreglaTodo IA Logo" 
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover border border-emerald-200 shadow-sm group-hover:rotate-1 transition-transform" 
              referrerPolicy="no-referrer"
            />
            <div className="text-left">
              <div className="flex items-center gap-2">
                <span className="font-heading font-extrabold text-base sm:text-lg text-slate-900">ArreglaTodo IA</span>
                <span className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-xs">
                  Prueba 24H Gratis
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Sin cobro alguno • Solo con tu correo electrónico</p>
            </div>
          </div>

          {/* Top Free Trial Badge */}
          <div className="flex justify-center">
            <button
              onClick={onOpenFreeTrial}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100/80 border border-emerald-300 text-emerald-950 text-xs sm:text-sm font-extrabold shadow-sm hover:bg-emerald-200 transition-colors cursor-pointer"
            >
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-600 animate-ping" />
              <Gift className="w-4 h-4 text-emerald-700" />
              <span>🔥 PRUEBA GRATIS POR 24 HORAS (Sin ningún cobro • Solo con tu correo)</span>
            </button>
          </div>

          {/* Main Huge Title */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-900 tracking-tight leading-[1.1]">
            Repara cualquier cosa con ayuda de la{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 bg-clip-text text-transparent">
              Inteligencia Artificial
            </span>.
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-slate-600 font-normal leading-relaxed max-w-3xl mx-auto">
            <strong className="text-slate-900 font-semibold">ArreglaTodo IA</strong> analiza tu problema en segundos y te guía paso a paso para reparar electrodomésticos, muebles, plomería, electricidad, automóviles y más.
          </p>

          {/* CTA Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenFreeTrial}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base sm:text-lg font-extrabold text-white bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 shadow-xl shadow-emerald-600/30 hover:shadow-2xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2.5 cursor-pointer ring-2 ring-emerald-400/40"
            >
              <Gift className="w-5 h-5 text-yellow-300" />
              <span>🎁 Probar GRATIS por 24 Horas</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={onOpenCheckout}
              className="w-full sm:w-auto px-7 py-4 rounded-2xl text-base font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <span>🚀 Comprar de Por Vida ($8 USD)</span>
            </button>
          </div>

          {/* Free Trial Explicit Callout note */}
          <p className="text-xs text-slate-500 font-medium pt-1">
            ✨ <strong className="text-slate-800">Cero Tarjeta de Crédito Requerida:</strong> Prueba la plataforma durante 24 horas 100% gratis ingresando únicamente tu correo.
          </p>

          {/* Ratings & Social Proof & Bonus Highlights */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3 text-slate-700 text-xs sm:text-sm font-medium">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400" />
              ))}
            </div>
            <span className="font-bold text-slate-900">4.9/5 Calificación</span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 text-emerald-700 font-bold bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full text-xs">
              <Gift className="w-3.5 h-3.5 text-emerald-600" />
              2 Ebooks Gratis Incluidos
            </span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 text-blue-700 font-bold bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-full text-xs">
              <Mail className="w-3.5 h-3.5 text-blue-600" />
              Envío directo a tu correo
            </span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 text-slate-800 font-bold bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full text-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Garantía del 100% de Devolución
            </span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 text-indigo-700 font-bold bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-full text-xs">
              <RefreshCw className="w-3.5 h-3.5 text-indigo-600 animate-spin-slow" />
              Actualizaciones Constantes de IA
            </span>
          </div>

        </div>


        {/* HERO MOCKUP OF PRODUCT */}
        <div className="mt-12 md:mt-16 max-w-5xl mx-auto">
          <div className="relative rounded-3xl bg-slate-900 p-3 sm:p-4 md:p-6 shadow-2xl ring-1 ring-slate-800/80 gradient-border-blue animate-pulse-glow">
            
            {/* Window Top Controls */}
            <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-slate-800/80 px-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1">
                  app.arreglatodo.ia/diagnostico-activo
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full font-medium">
                  <Bot className="w-3.5 h-3.5 text-blue-400" />
                  Motor IA v2.5 Online
                </span>
              </div>
            </div>

            {/* App UI Inside Mockup */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-4">
              
              {/* Left Column: Interactive Trial Box inside Hero */}
              <div className="lg:col-span-5 bg-slate-800/60 rounded-2xl p-4 sm:p-5 border border-slate-700/60 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Wrench className="w-3.5 h-3.5 text-blue-400" />
                      Prueba un Diagnóstico En Vivo
                    </span>
                    <span className="text-[10px] text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full font-semibold">
                      Prueba en directo
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 mb-3">
                    Escribe lo que falla en tu casa o auto para ver la IA en acción:
                  </p>

                  <div className="relative mb-3">
                    <textarea
                      value={sampleQuery}
                      onChange={(e) => setSampleQuery(e.target.value)}
                      rows={3}
                      className="w-full bg-slate-900 text-slate-100 placeholder-slate-500 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-blue-500 resize-none font-sans"
                      placeholder="Ejemplo: La puerta del refrigerador no cierra bien..."
                    />
                  </div>

                  {/* Preset chips */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {samplePresets.map((preset) => (
                      <button
                        key={preset}
                        onClick={() => handleSimulateInHero(preset)}
                        className="text-[11px] bg-slate-700/50 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded-lg transition-colors text-left"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => handleSimulateInHero()}
                    disabled={analyzing}
                    className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-md shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {analyzing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-white" />
                        <span>Analizando con IA...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 fill-white" />
                        <span>Diagnosticar Ahora</span>
                      </>
                    )}
                  </button>

                  <a
                    href="#pantallas"
                    className="w-full py-2 rounded-xl text-xs text-blue-300 hover:text-white font-medium text-center transition-colors flex items-center justify-center gap-1"
                  >
                    Ver capturas de pantalla de la aplicación <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Right Column: Simulated Live Diagnosis Output Card */}
              <div className="lg:col-span-7 bg-slate-900/90 rounded-2xl p-4 sm:p-5 border border-slate-800 flex flex-col justify-between relative overflow-hidden min-h-[320px]">
                
                {analyzing ? (
                  <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center space-y-4 z-20">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 animate-pulse">
                        <Bot className="w-6 h-6" />
                      </div>
                      <div className="absolute inset-0 rounded-2xl border-2 border-blue-500 animate-ping opacity-25" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Consultando base neuronal de 5.000+ guías...</p>
                      <p className="text-xs text-slate-400 mt-1">Evaluando síntomas, seguridad y lista de herramientas</p>
                    </div>
                  </div>
                ) : null}

                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs font-bold text-white uppercase tracking-wider">
                        Diagnóstico Generado por IA
                      </span>
                    </div>
                    <span className="text-[11px] bg-blue-500/20 text-blue-300 font-medium px-2.5 py-0.5 rounded-md border border-blue-500/30">
                      Causa Probable: 98%
                    </span>
                  </div>

                  {/* Output Header */}
                  <div className="mt-3 bg-slate-800/80 rounded-xl p-3 border border-slate-700/50">
                    <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1">
                      Falla Identificada:
                    </div>
                    <p className="text-sm text-slate-100 font-medium">
                      {showResult
                        ? sampleQuery.includes('fuga')
                          ? 'Desgaste en junta tórica (O-ring) de lavabo. Requiere cambio de empaque de $2 USD.'
                          : sampleQuery.includes('auto')
                          ? 'Código P0300 detectado: Fallo de chispa en bujía o bobina encendido. Fácil sustitución.'
                          : 'Obstrucción por residuos en el filtro de drenaje o falla en sensor de seguro de puerta.'
                        : 'Obstrucción por restos de pelusa o monedas en el filtro de drenaje inferior.'}
                    </p>
                  </div>

                  {/* Quick Highlights */}
                  <div className="grid grid-cols-3 gap-2 mt-3">
                    <div className="bg-slate-800/40 p-2.5 rounded-xl border border-slate-800 text-center">
                      <span className="text-[10px] text-slate-400 block uppercase">Tiempo Dificultad</span>
                      <span className="text-xs font-bold text-emerald-400">20 min • Fácil</span>
                    </div>
                    <div className="bg-slate-800/40 p-2.5 rounded-xl border border-slate-800 text-center">
                      <span className="text-[10px] text-slate-400 block uppercase">Ahorro Técnico</span>
                      <span className="text-xs font-bold text-yellow-400">$180 USD</span>
                    </div>
                    <div className="bg-slate-800/40 p-2.5 rounded-xl border border-slate-800 text-center">
                      <span className="text-[10px] text-slate-400 block uppercase">Herramientas</span>
                      <span className="text-xs font-bold text-blue-400">Destornillador</span>
                    </div>
                  </div>

                  {/* Steps Preview */}
                  <div className="mt-3 space-y-2">
                    <div className="flex items-start gap-2 text-xs bg-slate-800/50 p-2.5 rounded-xl border border-slate-800/80 text-slate-300">
                      <span className="w-5 h-5 rounded-full bg-blue-600/30 text-blue-400 flex items-center justify-center font-bold shrink-0 text-[11px]">
                        1
                      </span>
                      <span>
                        <strong className="text-white">Desconexión:</strong> Desenchufa la corriente eléctrica y cierra llaves de paso.
                      </span>
                    </div>
                    <div className="flex items-start gap-2 text-xs bg-slate-800/50 p-2.5 rounded-xl border border-slate-800/80 text-slate-300">
                      <span className="w-5 h-5 rounded-full bg-blue-600/30 text-blue-400 flex items-center justify-center font-bold shrink-0 text-[11px]">
                        2
                      </span>
                      <span>
                        <strong className="text-white">Apertura de Filtro:</strong> Gira la rosca inferior y remueve residuos acumulados.
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1 text-emerald-400 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Incluye Alertas de Seguridad & Lista de Materiales
                  </span>
                  <a
                    href="#pantallas"
                    className="text-blue-400 hover:text-blue-300 font-bold underline cursor-pointer"
                  >
                    Ver capturas reales de la app →
                  </a>
                </div>

              </div>

            </div>

            {/* Floating Highlights Badges */}
            <div className="hidden md:flex absolute -bottom-5 left-8 bg-white text-slate-900 border border-slate-200 px-4 py-2 rounded-2xl shadow-xl items-center gap-2.5 text-xs font-bold">
              <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <p className="leading-tight">Ahorro medio comprobado</p>
                <p className="text-emerald-600 font-extrabold text-sm">$185 USD por reparación</p>
              </div>
            </div>

            <div className="hidden md:flex absolute -top-5 right-8 bg-white text-slate-900 border border-slate-200 px-4 py-2 rounded-2xl shadow-xl items-center gap-2.5 text-xs font-bold">
              <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <Camera className="w-4 h-4" />
              </div>
              <div>
                <p className="leading-tight">Reconocimiento por Foto</p>
                <p className="text-blue-600 font-extrabold text-xs">Identifica piezas al instante</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
