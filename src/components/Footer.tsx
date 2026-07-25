import React from 'react';
import { Shield, FileText, Gift } from 'lucide-react';
import appLogo from '../assets/images/app_logo_1784837719756.jpg';

interface FooterProps {
  onOpenFreeTrial?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenFreeTrial }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-1">
            <a href="#" className="flex items-center gap-3">
              <img 
                src={appLogo} 
                alt="ArreglaTodo IA Logo" 
                className="w-10 h-10 rounded-xl object-cover border border-slate-800 shadow-md"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-xl text-white tracking-tight">
                  ArreglaTodo <span className="text-blue-500">IA</span>
                </span>
                <span className="text-[11px] text-slate-400 font-medium">
                  Tu asistente inteligente
                </span>
              </div>
            </a>

            <p className="text-xs text-slate-400 leading-relaxed">
              La plataforma de inteligencia artificial número #1 para diagnosticar y guiar reparaciones paso a paso en el hogar, electrónica y vehículos.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white text-sm">Navegación</h4>
            <ul className="space-y-2 text-xs">
              {onOpenFreeTrial && (
                <li>
                  <button onClick={onOpenFreeTrial} className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 cursor-pointer">
                    <Gift className="w-3.5 h-3.5" />
                    <span>Prueba Gratis 24 Horas</span>
                  </button>
                </li>
              )}
              <li><a href="#caracteristicas" className="hover:text-white transition-colors">Ventajas</a></li>
              <li><a href="#como-funciona" className="hover:text-white transition-colors">Cómo Funciona</a></li>
              <li><a href="#pantallas" className="hover:text-white transition-colors">Pantallas</a></li>
              <li><a href="#categorias" className="hover:text-white transition-colors">Categorías</a></li>
              <li><a href="#comparacion" className="hover:text-white transition-colors">Comparativa</a></li>
            </ul>
          </div>

          {/* Legal Links Column */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white text-sm">Legal & Seguridad</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
                <Shield className="w-3.5 h-3.5 text-blue-500" />
                <span>Política de Privacidad</span>
              </li>
              <li className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
                <FileText className="w-3.5 h-3.5 text-blue-500" />
                <span>Términos y Condiciones</span>
              </li>
              <li className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
                <span>Garantía de Devolución</span>
              </li>
              <li className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
                <span>Aviso de Seguridad Térmica y Eléctrica</span>
              </li>
            </ul>
          </div>

          {/* Contact & Support Column */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white text-sm">Soporte & Contacto</h4>
            <p className="text-xs text-slate-400">
              ¿Tienes problemas, dudas o consultas con tu compra o prueba gratis? Escríbenos directamente:
            </p>
            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
              <a 
                href="mailto:soporte.arreglatodoia@gmail.com" 
                className="font-bold text-blue-400 hover:text-blue-300 underline block break-all transition-colors"
              >
                soporte.arreglatodoia@gmail.com
              </a>
              <p className="text-[10px] text-emerald-400 font-semibold">Soporte técnico y atención activa 24/7</p>
            </div>
            {onOpenFreeTrial && (
              <a
                href="https://arreglatodoia.base44.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-emerald-300 hover:underline block pt-1"
              >
                🔗 Link de Prueba Gratis: https://arreglatodoia.base44.app
              </a>
            )}
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} ArreglaTodo IA. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1">
            Plataforma de prueba gratuita de 24 horas sin ningún cobro previo.
          </p>
        </div>

      </div>
    </footer>
  );
};

