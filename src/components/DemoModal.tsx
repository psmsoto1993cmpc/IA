import React, { useState } from 'react';
import { 
  X, Wrench, Search, Camera, ArrowRight, ShieldCheck, Download, Heart, Trash2, 
  ArrowLeft, CheckCircle2, Clock, DollarSign, AlertTriangle, PhoneCall, Lock, 
  Sparkles, Home, MessageSquare, History, BookOpen, Calculator, Moon, RefreshCw, Zap
} from 'lucide-react';
import { RepairGuideResult } from '../types';
import appLogo from '../assets/images/app_logo_1784837719756.jpg';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCheckout: () => void;
  initialCategory?: string;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose, onOpenCheckout, initialCategory }) => {
  const [prompt, setPrompt] = useState('Mi lavadora pierde agua por la parte inferior durante el ciclo');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'Electrodomésticos');
  const [activeTab, setActiveTab] = useState<'inicio' | 'asistente' | 'favoritos' | 'historial' | 'biblioteca' | 'calculadoras'>('inicio');
  const [viewMode, setViewMode] = useState<'home' | 'guide'>('home');
  const [loading, setLoading] = useState(false);
  
  // Interactive security checks state
  const [securityChecks, setSecurityChecks] = useState<Record<number, boolean>>({
    0: false,
    1: false,
    2: false
  });

  // Default guide matching the user's exact screenshot
  const [guideResult, setGuideResult] = useState<RepairGuideResult>({
    diagnosis: "Procedimiento para identificar y sellar la fuente de una fuga de agua en la parte inferior de una lavadora doméstica.",
    estimatedTime: "60 a 90 minutos",
    difficulty: "Medio",
    riskLevel: "Riesgo medio",
    estimatedSavings: "$120 - $200 USD (Costo técnico evitado)",
    mandatorySafetyChecklist: [
      "He desconectado el enchufe de la lavadora de la toma de corriente",
      "He retirado toda la ropa del tambor para reducir el peso",
      "He despejado el área de trabajo para evitar resbalones"
    ],
    safetyAlerts: [
      "Desconecta siempre el cable eléctrico antes de manipular componentes internos.",
      "Cierra las llaves de paso de agua para evitar derrame accidental."
    ],
    toolsNeeded: [
      "Destornillador punta cruz (Phillips)",
      "Alicates de presión",
      "Linterna LED",
      "Llave inglesa"
    ],
    materialsNeeded: [
      { item: "Abrazaderas metálicas nuevas", optional: false },
      { item: "Sellador de silicona para juntas (opcional)", optional: true },
      { item: "Paño de limpieza", optional: false }
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Inspección de mangueras de entrada",
        description: "Retira la lavadora de su lugar y revisa las mangueras de conexión trasera para verificar que las gomas de sellado no estén resecas o dañadas.",
        tip: "Si la manguera está rígida o agrietada, cámbiala por una nueva de la medida estándar chilena (3/4 pulgada).",
        imageUrl: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&q=80&w=800"
      },
      {
        stepNumber: 2,
        title: "Revisión del filtro de drenaje",
        description: "Abre la escotilla inferior derecha, desenrosca el filtro con cuidado y limpia residuos de pelusa, monedas u objetos atrapados.",
        tip: "Coloca una bandeja plana o paño absorber para capturar el agua acumulada."
      },
      {
        stepNumber: 3,
        title: "Verificación de la bomba de drenaje y abrazaderas",
        description: "Inspecciona las abrazaderas metálicas que conectan la tina a la bomba de agua y aprieta o sustituye las corroídas.",
        tip: "Si hay humedad en el eje central de la bomba, reemplaza el motor de drenaje."
      }
    ],
    howToVerify: "Realiza un ciclo de lavado corto (solo agua, sin ropa) y observa la parte inferior con una linterna para confirmar que no haya rastro de humedad o goteo tras el centrifugado.",
    commonErrors: [
      "No limpiar el filtro de drenaje correctamente",
      "Reutilizar abrazaderas oxidadas",
      "No asegurar bien la rosca de la manguera de entrada"
    ],
    whenToCallPro: "Si tras revisar mangueras, filtro y bomba la fuga persiste o proviene del interior del tambor o del rodamiento principal, contacta a un servicio técnico certificado, ya que requiere herramientas especializadas y desarme mayor."
  });

  if (!isOpen) return null;

  const handleRunAiDiagnostic = async (customPrompt?: string, customCat?: string) => {
    const text = customPrompt || prompt;
    const cat = customCat || selectedCategory;
    if (!text.trim()) return;

    setLoading(true);

    try {
      const res = await fetch('/api/repair-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: text, category: cat })
      });
      const data = await res.json();
      if (data.success && data.result) {
        setGuideResult(data.result);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setViewMode('guide');
    }
  };

  const completedChecksCount = Object.values(securityChecks).filter(Boolean).length;
  const totalChecks = guideResult.mandatorySafetyChecklist?.length || 3;
  const allChecksConfirmed = completedChecksCount >= totalChecks;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-slate-900 text-white rounded-3xl w-full max-w-3xl border border-slate-800 shadow-2xl flex flex-col my-auto max-h-[95vh] overflow-hidden">
        
        {/* Modal Top Header */}
        <div className="px-4 py-3 sm:px-6 sm:py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950 shrink-0">
          <div className="flex items-center gap-3">
            <img 
              src={appLogo} 
              alt="ArreglaTodo IA Logo" 
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-cover border border-blue-500/40 shadow-sm"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-heading font-bold text-sm sm:text-base text-white">Vista e Imágenes Referenciales de la App</h3>
                <span className="text-[10px] bg-blue-500/20 text-blue-400 font-bold px-2 py-0.5 rounded-full border border-blue-500/30">
                  ArreglaTodo IA
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-400">Capturas de pantalla reales e interfaz de usuario de ArreglaTodo IA</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Main Body: Smartphone Viewport Frame */}
        <div className="p-3 sm:p-6 overflow-y-auto flex-1 bg-slate-950 flex justify-center">
          
          <div className="w-full max-w-md bg-slate-50 text-slate-900 rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col min-h-[620px] max-h-[78vh] relative">
            
            {/* App Internal Top Bar */}
            <div className="px-4 py-3 border-b border-slate-200/80 bg-white flex items-center justify-between shrink-0 shadow-2xs z-10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm font-bold">
                  <Wrench className="w-4 h-4" />
                </div>
                <span className="font-heading font-extrabold text-sm text-slate-900">ArreglaTodo <span className="text-blue-600">IA</span></span>
              </div>

              <div className="flex items-center gap-2">
                <button className="px-2.5 py-1 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-lg shadow-2xs hover:bg-slate-50">
                  CL
                </button>
                <button className="p-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg shadow-2xs hover:bg-slate-50">
                  <Moon className="w-4 h-4 text-slate-700" />
                </button>
              </div>
            </div>

            {/* App Content Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/60 pb-20">
              
              {loading ? (
                <div className="py-20 text-center space-y-4 my-auto">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600/10 text-blue-600 border border-blue-500/30 mx-auto flex items-center justify-center animate-spin">
                    <RefreshCw className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-bold text-slate-900">Generando diagnóstico con IA...</p>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto">Analizando manuales, alertas de seguridad y pasos para tu reparación</p>
                </div>
              ) : viewMode === 'guide' ? (
                
                /* DIAGNOSIS / REPAIR GUIDE VIEW (Matching Screenshots) */
                <div className="space-y-4 animate-in fade-in duration-200">
                  
                  {/* Top Bar Actions */}
                  <div className="flex items-center justify-between pt-1">
                    <button 
                      onClick={() => setViewMode('home')}
                      className="text-xs text-slate-600 hover:text-slate-900 font-semibold flex items-center gap-1 cursor-pointer bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-2xs"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Volver</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button className="px-2.5 py-1 bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg shadow-2xs flex items-center gap-1 hover:bg-slate-50">
                        <Download className="w-3.5 h-3.5 text-slate-600" />
                        <span>Descargar PDF</span>
                      </button>
                      <button className="p-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg shadow-2xs hover:bg-slate-50">
                        <Heart className="w-3.5 h-3.5 text-rose-500" />
                      </button>
                      <button className="p-1.5 bg-white border border-slate-200 text-slate-400 hover:text-rose-600 rounded-lg shadow-2xs">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Category Pill */}
                  <div>
                    <span className="text-[11px] bg-slate-200/70 text-slate-700 font-semibold px-2.5 py-0.5 rounded-md">
                      {selectedCategory}
                    </span>
                  </div>

                  {/* Guide Main Title & Description */}
                  <div className="space-y-1.5">
                    <h2 className="font-heading font-extrabold text-xl text-slate-900 leading-tight">
                      Reparación de fuga de agua en lavadora
                    </h2>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {guideResult.diagnosis}
                    </p>
                  </div>

                  {/* Difficulty & Time Badges */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="bg-amber-100 text-amber-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                      🟡 {guideResult.difficulty}
                    </span>
                    <span className="bg-amber-50 text-amber-800 border border-amber-200/80 text-[11px] font-bold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-amber-700" />
                      {guideResult.riskLevel || 'Riesgo medio'}
                    </span>
                    <span className="bg-slate-200/60 text-slate-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-600" />
                      {guideResult.estimatedTime}
                    </span>
                  </div>

                  {/* MANDATORY SAFETY CHECKLIST (Red Box from Screenshot) */}
                  <div className="bg-rose-50/90 border border-rose-200/90 rounded-2xl p-3.5 sm:p-4 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-2xs">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-rose-900">Comprobaciones de seguridad obligatorias</h4>
                        <p className="text-[11px] text-rose-700">Marca todas las casillas para desbloquear los pasos. No te saltes ninguna.</p>
                      </div>
                    </div>

                    {/* Interactive Checkbox Items */}
                    <div className="space-y-2 pt-1">
                      {(guideResult.mandatorySafetyChecklist || [
                        "He desconectado el enchufe de la lavadora de la toma de corriente",
                        "He retirado toda la ropa del tambor para reducir el peso",
                        "He despejado el área de trabajo para evitar resbalones"
                      ]).map((item, idx) => {
                        const isChecked = !!securityChecks[idx];
                        return (
                          <label 
                            key={idx} 
                            onClick={() => setSecurityChecks(prev => ({ ...prev, [idx]: !prev[idx] }))}
                            className={`flex items-start gap-2.5 p-2.5 rounded-xl border transition-all cursor-pointer text-xs font-medium ${
                              isChecked 
                                ? 'bg-white border-emerald-300 text-slate-900 shadow-2xs' 
                                : 'bg-white/80 border-rose-200/80 text-rose-950 hover:bg-white'
                            }`}
                          >
                            <input 
                              type="checkbox" 
                              checked={isChecked}
                              onChange={() => {}}
                              className="mt-0.5 rounded text-blue-600 focus:ring-blue-500 w-4 h-4 shrink-0" 
                            />
                            <span className={isChecked ? 'line-through text-slate-500' : ''}>{item}</span>
                          </label>
                        );
                      })}
                    </div>

                    <div className="text-[11px] font-bold text-rose-800 flex items-center gap-1.5 pt-1">
                      <Lock className="w-3.5 h-3.5 text-rose-600" />
                      <span>
                        {allChecksConfirmed 
                          ? '¡Comprobaciones confirmadas! Pasos listos para ejecutar' 
                          : `Los pasos permanecen bloqueados hasta confirmar todo (${completedChecksCount}/${totalChecks})`
                        }
                      </span>
                    </div>
                  </div>

                  {/* TOOLS NEEDED (Blue Box from Screenshot) */}
                  <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-3.5 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-700">
                      <Wrench className="w-4 h-4 text-blue-600" />
                      <span>Herramientas necesarias</span>
                    </div>
                    <ul className="space-y-1 pl-6 list-disc text-xs text-slate-700">
                      {(guideResult.toolsNeeded || [
                        "Destornillador punta cruz (Phillips)",
                        "Alicates de presión",
                        "Linterna LED",
                        "Llave inglesa"
                      ]).map((t, idx) => (
                        <li key={idx}>{t}</li>
                      ))}
                    </ul>
                  </div>

                  {/* MATERIALS NEEDED (Purple Box from Screenshot) */}
                  <div className="bg-indigo-50/60 border border-indigo-100 rounded-2xl p-3.5 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-indigo-700">
                      <Sparkles className="w-4 h-4 text-indigo-600" />
                      <span>Materiales necesarios</span>
                    </div>
                    <ul className="space-y-1 pl-6 list-disc text-xs text-slate-700">
                      {guideResult.materialsNeeded.map((m, idx) => (
                        <li key={idx}>{m.item} {m.optional ? '(opcional)' : ''}</li>
                      ))}
                    </ul>
                  </div>

                  {/* STEPS SECTION (From Screenshot) */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading font-extrabold text-sm text-slate-900">
                        Pasos de la reparación
                      </h3>
                      <span className="text-[10px] bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full font-bold">
                        ⏳ Generando {guideResult.steps.length}/{guideResult.steps.length}
                      </span>
                    </div>

                    {guideResult.steps.map((step) => (
                      <div key={step.stepNumber} className="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-3 shadow-2xs">
                        <div className="flex items-center gap-2.5">
                          <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                            {step.stepNumber}
                          </span>
                          <h4 className="font-extrabold text-xs text-slate-900">{step.title}</h4>
                        </div>

                        {/* Step Image */}
                        {step.imageUrl && (
                          <div className="rounded-xl overflow-hidden border border-slate-200 max-h-40 bg-slate-100">
                            <img 
                              src={step.imageUrl} 
                              alt={step.title} 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        )}

                        <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>

                        {step.tip && (
                          <div className="bg-blue-50/80 border border-blue-100 p-2.5 rounded-xl text-[11px] text-blue-900 leading-normal">
                            💡 {step.tip}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* HOW TO VERIFY (Green Box from Screenshot) */}
                  {guideResult.howToVerify && (
                    <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-3.5 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Cómo comprobar la reparación</span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed pl-6">
                        {guideResult.howToVerify}
                      </p>
                    </div>
                  )}

                  {/* COMMON ERRORS (Orange Box from Screenshot) */}
                  {guideResult.commonErrors && (
                    <div className="bg-amber-50/80 border border-amber-200/80 rounded-2xl p-3.5 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                        <AlertTriangle className="w-4 h-4 text-amber-600" />
                        <span>Errores comunes</span>
                      </div>
                      <ul className="space-y-1 pl-6 list-disc text-xs text-amber-900/90">
                        {guideResult.commonErrors.map((e, idx) => (
                          <li key={idx}>{e}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* WHEN TO CALL A PROFESSIONAL (Red Box from Screenshot) */}
                  {guideResult.whenToCallPro && (
                    <div className="bg-rose-50/90 border border-rose-200/90 rounded-2xl p-3.5 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-bold text-rose-900">
                        <PhoneCall className="w-4 h-4 text-rose-600" />
                        <span>Cuándo llamar a un profesional</span>
                      </div>
                      <p className="text-xs text-rose-950 leading-relaxed pl-6">
                        {guideResult.whenToCallPro}
                      </p>
                    </div>
                  )}

                </div>

              ) : (

                /* HOME SCREEN (Matching Screenshots) */
                <div className="space-y-5 animate-in fade-in duration-200">
                  
                  {/* Hero Badge */}
                  <div className="text-center pt-2">
                    <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-600 border border-blue-100 px-3 py-1 rounded-full text-xs font-semibold">
                      🤖 Asistente inteligente de reparaciones
                    </span>
                  </div>

                  {/* Hero Heading */}
                  <div className="text-center space-y-2">
                    <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                      ¿Qué necesitas reparar hoy?
                    </h1>
                    <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">
                      Escribe tu problema o sube una foto y la IA te dará una guía paso a paso para solucionarlo.
                    </p>
                  </div>

                  {/* Search Input */}
                  <div className="relative pt-1">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="Ejemplo: Mi lavadora pierde agua..."
                      className="w-full bg-white text-slate-900 text-xs rounded-2xl pl-10 pr-4 py-3 border border-slate-200 shadow-2xs focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <button
                      onClick={() => handleRunAiDiagnostic()}
                      className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold text-xs rounded-2xl shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98"
                    >
                      <ArrowRight className="w-4 h-4" />
                      <span>Diagnosticar con IA</span>
                    </button>

                    <button
                      onClick={() => handleRunAiDiagnostic()}
                      className="w-full py-3 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98"
                    >
                      <Camera className="w-4 h-4 text-slate-700" />
                      <span>Analizar una fotografía</span>
                    </button>
                  </div>

                  {/* Quick Access Row (2x2 Grid) */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button 
                      onClick={() => setViewMode('guide')}
                      className="bg-white border border-slate-200/80 p-3 rounded-2xl shadow-2xs flex items-center gap-2.5 hover:bg-slate-50 transition-all text-left"
                    >
                      <span className="text-base">❤️</span>
                      <span className="text-xs font-bold text-slate-800">Favoritos</span>
                    </button>

                    <button 
                      onClick={() => setViewMode('guide')}
                      className="bg-white border border-slate-200/80 p-3 rounded-2xl shadow-2xs flex items-center gap-2.5 hover:bg-slate-50 transition-all text-left"
                    >
                      <span className="text-base">⏱️</span>
                      <span className="text-xs font-bold text-slate-800">Historial</span>
                    </button>

                    <button 
                      onClick={() => setViewMode('guide')}
                      className="bg-white border border-slate-200/80 p-3 rounded-2xl shadow-2xs flex items-center gap-2.5 hover:bg-slate-50 transition-all text-left"
                    >
                      <span className="text-base">📚</span>
                      <span className="text-xs font-bold text-slate-800">Biblioteca</span>
                    </button>

                    <button 
                      onClick={() => setViewMode('guide')}
                      className="bg-white border border-slate-200/80 p-3 rounded-2xl shadow-2xs flex items-center gap-2.5 hover:bg-slate-50 transition-all text-left"
                    >
                      <span className="text-base">🧮</span>
                      <span className="text-xs font-bold text-slate-800">Calculadoras</span>
                    </button>
                  </div>

                  {/* Categories Grid (From Screenshot 2) */}
                  <div className="space-y-2.5 pt-2">
                    <h3 className="font-heading font-extrabold text-sm text-slate-900">
                      Categorías
                    </h3>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        onClick={() => {
                          setSelectedCategory('Hogar');
                          handleRunAiDiagnostic('Problema en puerta de cocina o mueble', 'Hogar');
                        }}
                        className="bg-blue-50/80 hover:bg-blue-100/80 text-blue-800 border border-blue-100 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102"
                      >
                        <span className="text-2xl">🏠</span>
                        <span className="text-xs font-bold">Hogar</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedCategory('Plomería');
                          handleRunAiDiagnostic('Fuga de agua en llave de paso lavabo', 'Plomería');
                        }}
                        className="bg-cyan-50/80 hover:bg-cyan-100/80 text-cyan-800 border border-cyan-100 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102"
                      >
                        <span className="text-2xl">🚿</span>
                        <span className="text-xs font-bold">Plomería</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedCategory('Electricidad');
                          handleRunAiDiagnostic('Enchufe de pared echa chispas', 'Electricidad');
                        }}
                        className="bg-amber-50/80 hover:bg-amber-100/80 text-amber-800 border border-amber-100 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102"
                      >
                        <span className="text-2xl">⚡</span>
                        <span className="text-xs font-bold">Electricidad</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedCategory('Automóvil');
                          handleRunAiDiagnostic('Auto no enciende y luces parpadean', 'Automóvil');
                        }}
                        className="bg-rose-50/80 hover:bg-rose-100/80 text-rose-800 border border-rose-100 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102"
                      >
                        <span className="text-2xl">🚗</span>
                        <span className="text-xs font-bold">Automóvil</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedCategory('Muebles');
                          handleRunAiDiagnostic('Silla de madera tambalea o cajón trabado', 'Muebles');
                        }}
                        className="bg-orange-50/80 hover:bg-orange-100/80 text-orange-800 border border-orange-100 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102"
                      >
                        <span className="text-2xl">🪑</span>
                        <span className="text-xs font-bold">Muebles</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedCategory('Tecnología');
                          handleRunAiDiagnostic('Smart TV no enciende la pantalla', 'Tecnología');
                        }}
                        className="bg-purple-50/80 hover:bg-purple-100/80 text-purple-800 border border-purple-100 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102"
                      >
                        <span className="text-2xl">📱</span>
                        <span className="text-xs font-bold">Tecnología</span>
                      </button>
                    </div>
                  </div>

                </div>
              )}

            </div>

            {/* FIXED BOTTOM NAVIGATION BAR (From Screenshots) */}
            <div className="absolute bottom-0 inset-x-0 bg-white border-t border-slate-200 px-2 py-1.5 flex items-center justify-around text-[10px] font-medium text-slate-500 z-20 shadow-lg">
              <button 
                onClick={() => { setActiveTab('inicio'); setViewMode('home'); }}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl cursor-pointer ${
                  activeTab === 'inicio' ? 'text-blue-600 font-bold' : 'hover:text-slate-900'
                }`}
              >
                <Home className="w-4 h-4" />
                <span>Inicio</span>
              </button>

              <button 
                onClick={() => { setActiveTab('asistente'); setViewMode('home'); }}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl cursor-pointer ${
                  activeTab === 'asistente' ? 'text-blue-600 font-bold' : 'hover:text-slate-900'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Asistente IA</span>
              </button>

              <button 
                onClick={() => { setActiveTab('favoritos'); setViewMode('guide'); }}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl cursor-pointer ${
                  activeTab === 'favoritos' ? 'text-blue-600 font-bold' : 'hover:text-slate-900'
                }`}
              >
                <Heart className="w-4 h-4" />
                <span>Favoritos</span>
              </button>

              <button 
                onClick={() => { setActiveTab('historial'); setViewMode('guide'); }}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl cursor-pointer ${
                  activeTab === 'historial' ? 'text-blue-600 font-bold' : 'hover:text-slate-900'
                }`}
              >
                <History className="w-4 h-4" />
                <span>Historial</span>
              </button>

              <button 
                onClick={() => { setActiveTab('biblioteca'); setViewMode('home'); }}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl cursor-pointer ${
                  activeTab === 'biblioteca' ? 'text-blue-600 font-bold' : 'hover:text-slate-900'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Biblioteca</span>
              </button>

              <button 
                onClick={() => { setActiveTab('calculadoras'); setViewMode('home'); }}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl cursor-pointer ${
                  activeTab === 'calculadoras' ? 'text-blue-600 font-bold' : 'hover:text-slate-900'
                }`}
              >
                <Calculator className="w-4 h-4" />
                <span>Calculadoras</span>
              </button>
            </div>

          </div>

        </div>

        {/* Modal Bottom Banner CTA */}
        <div className="p-3 sm:p-4 border-t border-slate-800 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-300 text-center sm:text-left">
            <span className="font-semibold text-white">¿Te gusta esta interfaz?</span> Consigue acceso ilimitado a más de 5,000 reparaciones por solo <strong className="text-emerald-400">$8 USD</strong> (Acceso de por vida).
          </div>

          <button
            onClick={() => {
              onClose();
              onOpenCheckout();
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <span>🚀 Obtener por $8 USD</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
