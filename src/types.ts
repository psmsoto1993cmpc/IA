export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  badge?: string;
}

export interface StepItem {
  number: number;
  title: string;
  description: string;
  icon: string;
  detail: string;
}

export interface AppScreen {
  id: string;
  name: string;
  tagline: string;
  description: string;
  iconName: string;
  badge: string;
  previewType: 'dashboard' | 'chat' | 'photo' | 'checklist' | 'library' | 'favorites';
}

export interface CategoryItem {
  id: string;
  name: string;
  icon: string;
  count: string;
  examples: string[];
  gradient: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  stars: number;
  comment: string;
  repairTag: string;
  savedAmount: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface RepairGuideResult {
  diagnosis: string;
  estimatedTime: string;
  difficulty: 'Fácil' | 'Intermedio' | 'Avanzado' | 'Medio';
  riskLevel?: 'Riesgo bajo' | 'Riesgo medio' | 'Riesgo alto';
  estimatedSavings: string;
  safetyAlerts: string[];
  mandatorySafetyChecklist?: string[];
  toolsNeeded?: string[];
  materialsNeeded: { item: string; optional?: boolean }[];
  steps: {
    stepNumber: number;
    title: string;
    description: string;
    tip?: string;
    imageUrl?: string;
  }[];
  howToVerify?: string;
  commonErrors?: string[];
  whenToCallPro?: string;
}
