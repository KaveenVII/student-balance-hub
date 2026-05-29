export interface StressSign {
  id: string;
  category: 'mental' | 'physical' | 'social';
  label: string;
  description: string;
}

export interface ReframeScenario {
  id: string;
  situation: string;
  distortion: string; // e.g., Catastrophizing, All-or-Nothing
  negativeThought: string;
  balancedReframer: string;
  actionItem: string;
}

export interface ScheduleActivity {
  id: string;
  name: string;
  category: 'academic' | 'sleep' | 'social' | 'hobby' | 'rest';
  hours: number;
  icon: string;
}

export interface StressProfile {
  mentalScore: number;
  physicalScore: number;
  socialScore: number;
  totalScore: number;
  timestamp: string;
}
