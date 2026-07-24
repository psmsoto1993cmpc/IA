import React from 'react';
import { CATEGORIES_DATA } from '../data/mockData';
import { Home, Zap, Car, Smartphone, Droplets, Armchair, Trees, Package, ArrowRight, Check } from 'lucide-react';

interface CategoriesProps {
  onOpenDemoCategory: (categoryName: string) => void;
}

export const Categories: React.FC<CategoriesProps> = ({ onOpenDemoCategory }) => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home':
        return <Home className="w-6 h-6 text-blue-600" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-amber-500" />;
      case 'Car':
        return <Car className="w-6 h-6 text-emerald-600" />;
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 text-cyan-600" />;
      case 'Droplets':
        return <Droplets className="w-6 h-6 text-sky-600" />;
      case 'Armchair':
        return <Armchair className="w-6 h-6 text-orange-600" />;
      case 'Trees':
        return <Trees className="w-6 h-6 text-green-600" />;
      case 'Package':
        return <Package className="w-6 h-6 text-purple-600" />;
      default:
        return <Home className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <section id="categorias" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-100/70 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider">
            Cobertura Total
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900 tracking-tight">
            Categorías <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Disponibles</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg font-normal">
            No importa la complejidad ni la marca. ArreglaTodo IA cubre prácticamente cualquier objeto de tu día a día.
          </p>
        </div>

        {/* 8 Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES_DATA.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onOpenDemoCategory(cat.name)}
              className="group bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    {getCategoryIcon(cat.icon)}
                  </div>
                  <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                    {cat.count}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl text-slate-900 group-hover:text-blue-600 transition-colors mb-3">
                  {cat.name}
                </h3>

                {/* Example Problems List */}
                <ul className="space-y-1.5 mb-5">
                  {cat.examples.map((ex, idx) => (
                    <li key={idx} className="text-xs text-slate-600 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600 group-hover:text-blue-700">
                <span>Ver capturas de {cat.name}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
