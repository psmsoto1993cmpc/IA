import React from 'react';
import { FEATURES_DATA } from '../data/mockData';
import { Bot, Camera, Wrench, ShieldAlert, ClipboardList, Library, ArrowUpRight } from 'lucide-react';

interface FeaturesProps {
  onOpenDemo: () => void;
}

export const Features: React.FC<FeaturesProps> = ({ onOpenDemo }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Bot':
        return <Bot className="w-6 h-6 text-blue-600" />;
      case 'Camera':
        return <Camera className="w-6 h-6 text-indigo-600" />;
      case 'Wrench':
        return <Wrench className="w-6 h-6 text-blue-600" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-6 h-6 text-amber-600" />;
      case 'ClipboardList':
        return <ClipboardList className="w-6 h-6 text-emerald-600" />;
      case 'Library':
        return <Library className="w-6 h-6 text-purple-600" />;
      default:
        return <Bot className="w-6 h-6 text-blue-600" />;
    }
  };

  const getIconBg = (iconName: string) => {
    switch (iconName) {
      case 'Bot':
        return 'bg-blue-50 border-blue-100';
      case 'Camera':
        return 'bg-indigo-50 border-indigo-100';
      case 'Wrench':
        return 'bg-sky-50 border-sky-100';
      case 'ShieldAlert':
        return 'bg-amber-50 border-amber-100';
      case 'ClipboardList':
        return 'bg-emerald-50 border-emerald-100';
      case 'Library':
        return 'bg-purple-50 border-purple-100';
      default:
        return 'bg-blue-50 border-blue-100';
    }
  };

  return (
    <section id="caracteristicas" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
            Ventajas Exclusivas
          </div>
          
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900 tracking-tight">
            ¿Por qué elegir <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">ArreglaTodo IA</span>?
          </h2>

          <p className="text-slate-600 text-base sm:text-lg font-normal">
            Diseñado para que cualquier persona pueda resolver averías cotidianas sin depender de técnicos costosos ni perder horas buscando en internet.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES_DATA.map((feature) => (
            <div
              key={feature.id}
              onClick={onOpenDemo}
              className="group relative bg-white rounded-2xl p-7 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between overflow-hidden"
            >
              {/* Subtle top hover accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-13 h-13 rounded-2xl border ${getIconBg(feature.icon)} flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform`}>
                    {getIcon(feature.icon)}
                  </div>

                  {feature.badge && (
                    <span className="text-[11px] font-bold text-slate-600 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full group-hover:bg-blue-50 group-hover:text-blue-700 group-hover:border-blue-200 transition-colors">
                      {feature.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-heading font-bold text-xl text-slate-900 group-hover:text-blue-600 transition-colors mb-2.5 flex items-center justify-between">
                  <span>{feature.title}</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all opacity-0 group-hover:opacity-100" />
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600 group-hover:text-blue-700">
                <span>Probar función</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
