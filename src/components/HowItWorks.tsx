import React from 'react';
import { STEPS_DATA } from '../data/mockData';
import { MessageSquareText, Cpu, FileCheck, CheckCircle2, ArrowRight, Gift } from 'lucide-react';

interface HowItWorksProps {
  onOpenFreeTrial: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onOpenFreeTrial }) => {
  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquareText':
        return <MessageSquareText className="w-6 h-6 text-blue-600" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-indigo-600" />;
      case 'FileCheck':
        return <FileCheck className="w-6 h-6 text-sky-600" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-6 h-6 text-emerald-600" />;
      default:
        return <MessageSquareText className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <section id="como-funciona" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Subtle background graphic */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-100/70 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider">
            Sencillo y Rápido
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900 tracking-tight">
            ¿Cómo funciona <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">ArreglaTodo IA</span>?
          </h2>

          <p className="text-slate-600 text-base sm:text-lg font-normal">
            En solo 4 pasos conviertes cualquier avería doméstica en una reparación resuelta sin estrés.
          </p>
        </div>

        {/* 4 Steps Flow Chart with Connecting Line */}
        <div className="relative">
          {/* Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-blue-200 via-indigo-300 to-emerald-300 -translate-y-8 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {STEPS_DATA.map((step) => (
              <div
                key={step.number}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  {/* Step Number & Icon Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                      {getStepIcon(step.icon)}
                    </div>

                    <span className="w-9 h-9 rounded-full bg-slate-900 text-white font-heading font-bold text-sm flex items-center justify-center shadow-sm group-hover:bg-blue-600 transition-colors">
                      {step.number}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-heading font-bold text-xl text-slate-900 mb-2.5 group-hover:text-blue-600 transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {step.description}
                  </p>
                </div>

                {/* Example detail tag */}
                <div className="pt-4 border-t border-slate-100">
                  <span className="text-[11px] font-medium text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100 block italic">
                    💡 {step.detail}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Try Button */}
        <div className="mt-14 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenFreeTrial}
            className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-600/25 hover:shadow-xl transition-all cursor-pointer"
          >
            <Gift className="w-5 h-5 text-yellow-300" />
            <span>🎁 Probar Gratis por 24 Horas (Sin cobros, solo con tu correo)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};

