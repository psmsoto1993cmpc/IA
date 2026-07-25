import React, { useState } from 'react';
import { APP_SCREENS } from '../data/mockData';
import { 
  LayoutDashboard, Bot, Scan, ListCheck, BookOpen, Bookmark, 
  CheckCircle2, Search, ArrowRight, Camera, Wrench, ShieldAlert,
  Sparkles, Star, ChevronRight, MessageSquare, Play, Heart, Share2, Filter, Gift
} from 'lucide-react';

interface AppScreenshowcaseProps {
  onOpenFreeTrial: () => void;
}

export const AppScreenshowcase: React.FC<AppScreenshowcaseProps> = ({ onOpenFreeTrial }) => {
  const [activeTab, setActiveTab] = useState(APP_SCREENS[0].id);

  const selectedScreen = APP_SCREENS.find((s) => s.id === activeTab) || APP_SCREENS[0];

  const getTabIcon = (iconName: string) => {
    switch (iconName) {
      case 'LayoutDashboard':
        return <LayoutDashboard className="w-4 h-4" />;
      case 'BotHandshake':
        return <Bot className="w-4 h-4" />;
      case 'Scan':
        return <Scan className="w-4 h-4" />;
      case 'ListCheck':
        return <ListCheck className="w-4 h-4" />;
      case 'BookOpen':
        return <BookOpen className="w-4 h-4" />;
      case 'Bookmark':
        return <Bookmark className="w-4 h-4" />;
      default:
        return <LayoutDashboard className="w-4 h-4" />;
    }
  };

  return (
    <section id="pantallas" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
            Experiencia de Usuario Premium
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900 tracking-tight">
            Imágenes Referenciales y Capturas Reales de <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">ArreglaTodo IA</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg font-normal">
            Conoce cada pantalla de la interfaz de usuario de ArreglaTodo IA exactamente como la verás al obtener tu acceso.
          </p>
        </div>

        {/* Tab Navigation for Screens */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {APP_SCREENS.map((screen) => {
            const isActive = screen.id === activeTab;
            return (
              <button
                key={screen.id}
                onClick={() => setActiveTab(screen.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-102'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                }`}
              >
                {getTabIcon(screen.iconName)}
                <span>{screen.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Screen Display Area */}
        <div className="bg-slate-900 rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl border border-slate-800 transition-all duration-300">
          
          {/* Header Bar of the Mockup */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-widest bg-blue-500/10 px-2.5 py-0.5 rounded-md border border-blue-500/20">
                  {selectedScreen.badge}
                </span>
                <span className="text-xs text-slate-400">• Pantalla interactiva HD</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
                {selectedScreen.tagline}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                {selectedScreen.description}
              </p>
            </div>

            <button
              onClick={onOpenFreeTrial}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-yellow-400 hover:bg-yellow-300 transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer shadow-md"
            >
              <Gift className="w-3.5 h-3.5 text-slate-950" />
              <span>🎁 Probar Gratis 24 Horas</span>
            </button>
          </div>


          {/* Screen Content Renderers */}
          <div className="mt-6 min-h-[420px] bg-slate-950 rounded-2xl p-4 sm:p-6 border border-slate-800/80">
            
            {/* SCREEN 1: DASHBOARD */}
            {selectedScreen.previewType === 'dashboard' && (
              <div className="space-y-6">
                {/* Search Bar */}
                <div className="relative max-w-2xl mx-auto">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    readOnly
                    value="¿Qué necesitas reparar hoy? (ej. Aire acondicionado no enfría...)"
                    className="w-full bg-slate-900 text-slate-200 pl-12 pr-4 py-3.5 rounded-2xl border border-slate-700 text-sm"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl">
                    Buscar
                  </button>
                </div>

                {/* Quick Action Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 text-center space-y-1 hover:border-blue-500/50 transition-colors">
                    <Camera className="w-6 h-6 text-blue-400 mx-auto" />
                    <span className="text-xs font-bold text-white block">Escanear Foto</span>
                    <span className="text-[10px] text-slate-400">Cam / Galería</span>
                  </div>
                  <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 text-center space-y-1 hover:border-blue-500/50 transition-colors">
                    <Wrench className="w-6 h-6 text-indigo-400 mx-auto" />
                    <span className="text-xs font-bold text-white block">Diagnóstico IA</span>
                    <span className="text-[10px] text-slate-400">Por voz o texto</span>
                  </div>
                  <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 text-center space-y-1 hover:border-blue-500/50 transition-colors">
                    <ListCheck className="w-6 h-6 text-emerald-400 mx-auto" />
                    <span className="text-xs font-bold text-white block">En Progreso</span>
                    <span className="text-[10px] text-slate-400">2 reparaciones</span>
                  </div>
                  <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 text-center space-y-1 hover:border-blue-500/50 transition-colors">
                    <BookOpen className="w-6 h-6 text-purple-400 mx-auto" />
                    <span className="text-xs font-bold text-white block">5,000+ Guías</span>
                    <span className="text-[10px] text-slate-400">Ver catálogo</span>
                  </div>
                </div>

                {/* Recent Activity Card */}
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-300">Reparaciones Recientes en Tu Hogar</span>
                    <span className="text-[11px] text-blue-400">Ver historial</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between bg-slate-800/60 p-3 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                          98%
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">Lavadora LG DirectDrive</p>
                          <p className="text-[10px] text-slate-400">Completada hace 2 horas • Ahorro $160 USD</p>
                        </div>
                      </div>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-md font-bold">Resuelto</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SCREEN 2: CHAT CON IA */}
            {selectedScreen.previewType === 'chat' && (
              <div className="space-y-4 max-w-2xl mx-auto">
                <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Asistente Técnico ArreglaTodo IA</p>
                    <p className="text-[10px] text-emerald-400">Responde en menos de 1 segundo</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-end">
                    <div className="bg-blue-600 text-white text-xs p-3 rounded-2xl rounded-tr-none max-w-sm">
                      Hola IA, ¿cómo puedo saber si la fuga de mi lavabo viene de la rosca o del tubo de PVC?
                    </div>
                  </div>

                  <div className="flex justify-start">
                    <div className="bg-slate-900 border border-slate-800 text-slate-200 text-xs p-3.5 rounded-2xl rounded-tl-none max-w-md space-y-2">
                      <p className="font-semibold text-blue-400">¡Muy fácil! Haz esta prueba rápida:</p>
                      <p>1. Seca bien la tubería con papel cocina.</p>
                      <p>2. Abre el grifo durante 5 segundos.</p>
                      <p>3. Pasa un papel blanco por la rosca superior. Si sale húmedo, basta con cambiar la junta de goma de $1 USD.</p>
                      <div className="bg-amber-500/10 border border-amber-500/30 p-2 rounded-lg text-amber-300 text-[11px]">
                        ⚠️ Alerta: Coloca una cubeta debajo antes de desenroscar la trampa.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative mt-4">
                  <input
                    type="text"
                    readOnly
                    value="Escribe una pregunta para la IA..."
                    className="w-full bg-slate-900 text-slate-400 text-xs px-4 py-3 rounded-xl border border-slate-800"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white text-xs px-3 py-1 rounded-lg font-bold">
                    Enviar
                  </button>
                </div>
              </div>
            )}

            {/* SCREEN 3: PHOTO SCANNER */}
            {selectedScreen.previewType === 'photo' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 aspect-video flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600"
                    alt="Scan component"
                    className="w-full h-full object-cover opacity-60"
                  />
                  {/* Scanner Grid overlay */}
                  <div className="absolute inset-0 border-2 border-blue-500/50 m-6 rounded-xl flex items-center justify-center">
                    <div className="w-full h-0.5 bg-blue-500 animate-pulse shadow-lg shadow-blue-500" />
                    <span className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded font-mono font-bold">
                      RECONOCIENDO PIEZA...
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">Pieza Detectada:</span>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-bold">
                        Coincidencia 99.2%
                      </span>
                    </div>
                    <p className="text-sm font-bold text-blue-400">Cartucho Cerámico de Grifo 35mm</p>
                    <p className="text-xs text-slate-400">
                      Componente estándar para griferías monomando. Modelo compatible: Roca / Grohe / Genérico.
                    </p>
                  </div>

                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-[11px] text-amber-400 font-bold block">Estado de la Pieza:</span>
                    <p className="text-xs text-slate-300">Empaque interno fisurado por calcificación de agua dura.</p>
                  </div>

                  <button
                    onClick={onOpenFreeTrial}
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs cursor-pointer transition-colors"
                  >
                    Ver Guía de Reemplazo (Prueba Gratis 24H)
                  </button>
                </div>
              </div>
            )}

            {/* SCREEN 4: CHECKLIST */}
            {selectedScreen.previewType === 'checklist' && (
              <div className="space-y-3 max-w-2xl mx-auto">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="text-xs font-bold text-white">Pasos Completados: 2 de 4</span>
                  <div className="w-32 h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="w-1/2 h-full bg-blue-500" />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="bg-slate-900/90 p-3 rounded-xl border border-emerald-500/30 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5 fill-emerald-400/20" />
                    <div>
                      <span className="text-xs font-bold text-white line-through opacity-70">1. Cortar suministro eléctrico en el panel</span>
                      <p className="text-[11px] text-slate-400">Verificado con probador de tensión.</p>
                    </div>
                  </div>

                  <div className="bg-slate-900/90 p-3 rounded-xl border border-emerald-500/30 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5 fill-emerald-400/20" />
                    <div>
                      <span className="text-xs font-bold text-white line-through opacity-70">2. Retirar tapa protectora frontal</span>
                      <p className="text-[11px] text-slate-400">4 tornillos de estrella retirados.</p>
                    </div>
                  </div>

                  <div className="bg-blue-950/60 p-3 rounded-xl border border-blue-500/50 flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full border-2 border-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-blue-300">3. Sustituir fusible cilíndrico de 10A</span>
                      <p className="text-[11px] text-slate-300">Presiona suavemente las pestañas laterales con la pinza plana.</p>
                      <button className="mt-2 text-[10px] bg-blue-600 text-white font-bold px-3 py-1 rounded-lg">
                        Marcar Paso Completado
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SCREEN 5: BIBLIOTECA */}
            {selectedScreen.previewType === 'library' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Catálogo de 5,000+ Guías Validadas</span>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Filter className="w-3 h-3" /> Filtrar por Marca
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded font-bold">ELECTRODOMÉSTICOS</span>
                    <p className="text-xs font-bold text-white">Lavadoras Whirlpool / Samsung</p>
                    <p className="text-[10px] text-slate-400">340 manuales explicados</p>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-bold">AUTOMÓVIL</span>
                    <p className="text-xs font-bold text-white">Toyota / Nissan / Ford / Honda</p>
                    <p className="text-[10px] text-slate-400">520 diagnósticos frecuentes</p>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-[10px] bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded font-bold">TECNOLOGÍA</span>
                    <p className="text-xs font-bold text-white">Smart TVs / Consolás / Laptops</p>
                    <p className="text-[10px] text-slate-400">410 guías paso a paso</p>
                  </div>
                </div>
              </div>
            )}

            {/* SCREEN 6: FAVORITOS */}
            {selectedScreen.previewType === 'favorites' && (
              <div className="space-y-3 max-w-xl mx-auto">
                <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bookmark className="w-5 h-5 text-amber-400 fill-amber-400" />
                    <div>
                      <p className="text-xs font-bold text-white">Purga Anual de Filtro de Calentador de Agua</p>
                      <p className="text-[10px] text-slate-400">Guardado el 12 de Junio • Mantenimiento Preventivo</p>
                    </div>
                  </div>
                  <button className="text-xs bg-slate-800 text-slate-200 px-2.5 py-1 rounded-lg">Abrir</button>
                </div>

                <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bookmark className="w-5 h-5 text-amber-400 fill-amber-400" />
                    <div>
                      <p className="text-xs font-bold text-white">Revisión de Presión de Neumáticos y Fusibles Auto</p>
                      <p className="text-[10px] text-slate-400">Guardado el 4 de Julio • Vehículos</p>
                    </div>
                  </div>
                  <button className="text-xs bg-slate-800 text-slate-200 px-2.5 py-1 rounded-lg">Abrir</button>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
