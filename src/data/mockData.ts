import { FeatureItem, StepItem, AppScreen, CategoryItem, TestimonialItem, FaqItem } from '../types';

export const FEATURES_DATA: FeatureItem[] = [
  {
    id: 'f1',
    icon: 'Bot',
    title: 'IA que diagnostica problemas',
    description: 'Algoritmo avanzado entrenado con millones de manuales técnicos que interpreta síntomas específicos y determina la falla exacta.',
    badge: 'Precisión 99.4%'
  },
  {
    id: 'f2',
    icon: 'Camera',
    title: 'Analiza fotografías',
    description: 'Apunta la cámara de tu teléfono a cualquier cable, pieza rota o código de error y la IA identificará las partes al instante.',
    badge: 'Visión por Computadora'
  },
  {
    id: 'f3',
    icon: 'Wrench',
    title: 'Guías paso a paso',
    description: 'Instrucciones ultra precisas en lenguaje sencillo, acompañadas de gráficos interactivos y advertencias visuales.',
    badge: 'Paso a Paso'
  },
  {
    id: 'f4',
    icon: 'ShieldAlert',
    title: 'Alertas de seguridad',
    description: 'Te advierte proactivamente sobre riesgos de alto voltaje, fugas de gas o presión antes de tocar cualquier componente.',
    badge: 'Protección Total'
  },
  {
    id: 'f5',
    icon: 'ClipboardList',
    title: 'Lista automática de materiales',
    description: 'Genera instantáneamente la lista de herramientas necesarias y repuestos recomendados antes de comenzar a trabajar.',
    badge: 'Cero Compras Inútiles'
  },
  {
    id: 'f6',
    icon: 'Library',
    title: 'Miles de soluciones',
    description: 'Base de datos en constante actualización con más de 5,000 procedimientos validados por ingenieros y técnicos certificados.',
    badge: '+5,000 Guías'
  }
];

export const STEPS_DATA: StepItem[] = [
  {
    number: 1,
    title: 'Describe tu problema',
    description: 'Escribe en lenguaje natural lo que ocurre o sube una fotografía directa del objeto dañado.',
    icon: 'MessageSquareText',
    detail: 'Ejemplo: "Mi refrigerador hace un ruidito y no enfría abajo" o foto de una fugas.'
  },
  {
    number: 2,
    title: 'La IA analiza la situación',
    description: 'El motor neuronal procesa los síntomas, identifica la causa raíz y evalúa el nivel de dificultad.',
    icon: 'Cpu',
    detail: 'Procesa esquemas técnicos y códigos de error en menos de 3 segundos.'
  },
  {
    number: 3,
    title: 'Obtienes una guía personalizada',
    description: 'Recibes un plan estructurado con lista de herramientas, alertas de seguridad y el tutorial exacto.',
    icon: 'FileCheck',
    detail: 'Línea de tiempo estimada, diagrama explicativo y repuestos necesarios.'
  },
  {
    number: 4,
    title: 'Reparas el problema fácilmente',
    description: 'Sigue la lista interactiva de verificación en tiempo real y soluciona la falla ahorrando tiempo y dinero.',
    icon: 'CheckCircle2',
    detail: '¡Ahorra cientos de dólares en visitas técnicas innecesarias!'
  }
];

export const APP_SCREENS: AppScreen[] = [
  {
    id: 'screen-1',
    name: 'Pantalla principal',
    tagline: 'Centro de control inteligente de reparación',
    description: 'Acceso directo a diagnósticos rápidos, reparaciones recientes, escáner fotográfico y selector de categorías.',
    iconName: 'LayoutDashboard',
    badge: 'Inicio',
    previewType: 'dashboard'
  },
  {
    id: 'screen-2',
    name: 'Chat con IA',
    tagline: 'Asistente técnico personal 24/7',
    description: 'Haz preguntas específicas en cualquier momento del proceso. La IA responde con aclaraciones instantáneas.',
    iconName: 'BotHandshake',
    badge: 'Asistente IA',
    previewType: 'chat'
  },
  {
    id: 'screen-3',
    name: 'Análisis de fotografía',
    tagline: 'Reconocimiento visual de componentes',
    description: 'Identifica modelos, fusibles quemados, tipos de cables o fugas de agua con solo tomar una foto clara.',
    iconName: 'Scan',
    badge: 'Escáner',
    previewType: 'photo'
  },
  {
    id: 'screen-4',
    name: 'Checklist',
    tagline: 'Guía paso a paso interactiva',
    description: 'Marca cada paso conforme avanzas. Incluye temporizadores de secado y confirmaciones de seguridad.',
    iconName: 'ListCheck',
    badge: 'Interactivo',
    previewType: 'checklist'
  },
  {
    id: 'screen-5',
    name: 'Biblioteca',
    tagline: 'Más de 5,000 manuales optimizados',
    description: 'Explora por marca, modelo o tipo de aparato con filtros por tiempo de reparación y complejidad.',
    iconName: 'BookOpen',
    badge: 'Manuales',
    previewType: 'library'
  },
  {
    id: 'screen-6',
    name: 'Favoritos',
    tagline: 'Guarda tus guías y proyectos frecuentes',
    description: 'Mantén a la mano las rutinas de mantenimiento del coche, purga de filtros o ajustes de hogar.',
    iconName: 'Bookmark',
    badge: 'Guardados',
    previewType: 'favorites'
  }
];

export const CATEGORIES_DATA: CategoryItem[] = [
  {
    id: 'c1',
    name: 'Hogar',
    icon: 'Home',
    count: '1,240+ Guías',
    examples: ['Persianas atascadas', 'Cerraduras trabadas', 'Grietas en pared', 'Bisagras desajustadas'],
    gradient: 'from-blue-500/10 to-indigo-500/10'
  },
  {
    id: 'c2',
    name: 'Electricidad',
    icon: 'Zap',
    count: '890+ Guías',
    examples: ['Interruptor cortocircuitado', 'Toma de corriente', 'Lámpara LED parpadeante', 'Breakers'],
    gradient: 'from-amber-500/10 to-yellow-500/10'
  },
  {
    id: 'c3',
    name: 'Automóvil',
    icon: 'Car',
    count: '1,050+ Guías',
    examples: ['Batería descargada', 'Luz Check Engine', 'Cambio de fusibles', 'Frenos chillantes'],
    gradient: 'from-emerald-500/10 to-teal-500/10'
  },
  {
    id: 'c4',
    name: 'Tecnología',
    icon: 'Smartphone',
    count: '980+ Guías',
    examples: ['Pantalla de TV parpadea', 'Consola se sobrecalienta', 'Router sin internet', 'Portátil lento'],
    gradient: 'from-cyan-500/10 to-blue-500/10'
  },
  {
    id: 'c5',
    name: 'Plomería',
    icon: 'Droplets',
    count: '760+ Guías',
    examples: ['Fuga bajo lavabo', 'Inodoro que no descarga', 'Presión baja de agua', 'Desagüe obstruido'],
    gradient: 'from-sky-500/10 to-blue-600/10'
  },
  {
    id: 'c6',
    name: 'Muebles',
    icon: 'Armchair',
    count: '430+ Guías',
    examples: ['Patas flojas de silla', 'Cajón atascado', 'Montaje de armarios', 'Reparación de tapicería'],
    gradient: 'from-orange-500/10 to-amber-500/10'
  },
  {
    id: 'c7',
    name: 'Jardín',
    icon: 'Trees',
    count: '380+ Guías',
    examples: ['Cortacésped no arranca', 'Sistema de riego', 'Herramientas oxidadas', 'Bombas de agua'],
    gradient: 'from-green-500/10 to-emerald-600/10'
  },
  {
    id: 'c8',
    name: 'Electrodomésticos',
    icon: 'Package',
    count: '1,420+ Guías',
    examples: ['Lavadora no centrifuga', 'Microondas no calienta', 'Lavavajillas no drena', 'Horno eléctrico'],
    gradient: 'from-purple-500/10 to-indigo-600/10'
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Carlos Mendoza',
    role: 'Propietario de Casa',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200',
    stars: 5,
    comment: '¡Mi lavadora dejó de centrifugar un domingo! El técnico me pedía $180 USD solo por la visita. Subí una foto con ArreglaTodo IA y en 10 minutos limpié el filtro obstruido. ¡Increíble ahorro!',
    repairTag: 'Lavadora Samsung',
    savedAmount: '$180 USD ahorrados',
    verified: true
  },
  {
    id: 't2',
    name: 'Elena Rostova',
    role: 'Emprendedora',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    stars: 5,
    comment: 'Jamás había tomado un destornillador en mi vida. Con la lista de materiales y las alertas de seguridad pude reparar una fuga debajo del lavabo en solo 20 minutos. Muy fácil de entender.',
    repairTag: 'Fuga de Plomería',
    savedAmount: '$140 USD ahorrados',
    verified: true
  },
  {
    id: 't3',
    name: 'Roberto Gómez',
    role: 'Ingeniero Industrial',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    stars: 5,
    comment: 'Lo mejor es la precisión para diagnosticar fallas en autos. La luz de Check Engine se encendió y ArreglaTodo IA me dijo exactamente cuál fusible reemplazar sin ir al taller.',
    repairTag: 'Sensor de Auto',
    savedAmount: '$250 USD ahorrados',
    verified: true
  },
  {
    id: 't4',
    name: 'Sofía Valenzuela',
    role: 'Diseñadora de Interiores',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    stars: 5,
    comment: 'Arreglé una puerta de armario atascada y un enchufe defectuoso el primer día de uso. La interfaz es moderna, elegante y súper fluida. Vale cada centavo.',
    repairTag: 'Muebles & Electricidad',
    savedAmount: '$110 USD ahorrados',
    verified: true
  },
  {
    id: 't5',
    name: 'Miguel Ángel Torres',
    role: 'Arquitecto',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200',
    stars: 5,
    comment: 'La función de escanear fotografías para identificar cables y componentes me dejó con la boca abierta. Le mostré un panel antiguo y me identificó los fusibles quemados.',
    repairTag: 'Escanear Panel Eléctrico',
    savedAmount: '$300 USD ahorrados',
    verified: true
  },
  {
    id: 't6',
    name: 'Valeria Benítez',
    role: 'Estudiante Universitaria',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    stars: 5,
    comment: 'Mi Smart TV no encendía y pensé que tendría que comprar otra. Siguiendo el reseteo manual de condensadores que recomendó la IA, la TV volvió a la vida.',
    repairTag: 'Smart TV LG',
    savedAmount: '$450 USD ahorrados',
    verified: true
  }
];

export const FAQS_DATA: FaqItem[] = [
  {
    id: 'faq-free-trial-24h',
    question: '¿Puedo probar la aplicación GRATIS por 24 horas antes de comprar?',
    answer: '¡Sí, por supuesto! Puedes probar ArreglaTodo IA totalmente GRATIS durante 24 horas sin ningún cobro ni compromiso. No requerimos tarjeta de crédito ni datos de pago; únicamente ingresas tu correo electrónico en la plataforma (https://arreglatodoia.base44.app) y accedes de inmediato a todas las funciones.'
  },
  {
    id: 'faq-price',
    question: '¿Cuál es el precio y hay cobros recurrentes?',
    answer: 'El precio especial de oferta es de solo $8 USD (dólares) en un pago único de por vida. No hay suscripciones mensuales ni cargos ocultos. Pagas $8 USD una sola vez y obtienes acceso permanente para siempre.'
  },
  {
    id: 'faq-delivery',
    question: '¿Cómo y dónde recibiré mi compra y mis regalos?',
    answer: 'Todo será enviado instantáneamente a tu correo electrónico. Tras realizar el pago de $8 USD, recibirás un correo con tu enlace de acceso a ArreglaTodo IA más los enlaces de descarga directa para tus 2 Ebooks de regalo ("Kit de Emergencia: Guía Práctica para Tu Hogar" y "Plan Familiar de Emergencias").'
  },
  {
    id: 'faq-bonuses',
    question: '¿Qué incluyen los 2 Ebooks de regalo gratis?',
    answer: 'Incluye 2 manuales digitales PDF completos: 1) "Bono 1: Kit de Emergencia - Guía Práctica para Tu Hogar" con la lista de verificación para agua, alimentos, botiquín, iluminación y herramientas; y 2) "Bono 2: Plan Familiar de Emergencias" con la asignación de roles, rutas de evacuación, puntos de encuentro y teléfonos de urgencia.'
  },
  {
    id: 'faq-guarantee',
    question: '¿Cómo funciona la Garantía de Devolución del 100% del dinero?',
    answer: 'Tu compra es 100% libre de riesgo. Si compras el producto y sientes que no es para ti, no estás conforme o simplemente no te gusta, te devolvemos el 100% de tu dinero de manera inmediata y sin hacer preguntas.'
  },
  {
    id: 'faq-security',
    question: '¿La forma de pago es totalmente segura?',
    answer: 'Sí, la forma de pago es 100% segura. Utilizamos procesamiento encriptado con tecnología de seguridad SSL de 256 bits (la misma que usan los bancos). Puedes pagar de manera confiable con tarjetas de crédito, débito o PayPal.'
  },
  {
    id: 'faq-latam',
    question: '¿Está disponible en mi país de Latinoamérica?',
    answer: '¡Sí! ArreglaTodo IA está disponible para toda Latinoamérica (México, Colombia, Chile, Argentina, Perú, Ecuador, Guatemala, Bolivia, Costa Rica, Panamá, Uruguay, República Dominicana, El Salvador, Honduras y más). Puedes pagar en tu moneda local equivalente a $8 USD a través de tarjeta de crédito/débito o PayPal.'
  },
  {
    id: 'faq-1',
    question: '¿Necesito conocimientos técnicos?',
    answer: 'No, absolutamente ninguno. ArreglaTodo IA está diseñado pensando en personas sin experiencia previa. Todas las explicaciones utilizan un lenguaje directo y cotidiano, evitando jerga técnica confusa e indicando de manera exacta qué herramientas usar y cómo sostenerlas.'
  },
  {
    id: 'faq-2',
    question: '¿Funciona desde el celular?',
    answer: 'Sí, es 100% compatible con iPhone, teléfonos Android, tablets, iPads y computadoras de escritorio. Puedes acceder a la aplicación desde cualquier navegador móvil o instalarla en tu pantalla de inicio como una Web App nativa ultra rápida.'
  },
  {
    id: 'faq-3',
    question: '¿Qué tipo de reparaciones incluye?',
    answer: 'Cubre más de 5,000 tipos de reparaciones en electrodomésticos (lavadoras, refrigeradores, microondas), plomería, electricidad doméstica, mecánica automotriz básica, electrónica y gadgets, mobiliario, carpintería, aire acondicionado y herramientas de jardín.'
  },
  {
    id: 'faq-support-contact',
    question: '¿A qué correo puedo escribir si tengo alguna duda o consulta?',
    answer: 'Puedes escribirnos directamente a nuestro correo oficial de soporte: soporte.arreglatodoia@gmail.com. Nuestro equipo de atención responde activamente para resolver cualquier duda antes o después de tu compra.'
  },
  {
    id: 'faq-6',
    question: '¿Tiene actualizaciones?',
    answer: '¡Sí! Al adquirir ArreglaTodo IA por $8 USD obtienes acceso de por vida con actualizaciones semanales automáticas de la base de conocimientos y nuevas funciones de inteligencia artificial sin ningún costo adicional.'
  }
];
