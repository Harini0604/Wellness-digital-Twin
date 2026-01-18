export interface UserProfile {
  name: string;
  age: number;
  weight: number; // kg
  height: number; // cm
  goal: 'fitness' | 'weight_loss' | 'stress_reduction' | 'better_sleep' | 'general_wellness';
}

export interface HealthMetrics {
  steps: number;
  heartRate: number;
  hydration: number; // glasses of water
  sleepHours: number;
  stressLevel: number; // 1-10
}

export interface DailyData {
  day: string;
  steps: number;
  sleepHours: number;
  stressLevel: number;
}

export interface Recommendation {
  id: string;
  category: 'steps' | 'sleep' | 'hydration' | 'stress' | 'heart';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  impact: number; // estimated score improvement
}

export interface RadarDataPoint {
  category: string;
  value: number;
  fullMark: number;
}
