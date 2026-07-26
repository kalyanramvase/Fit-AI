export interface ProgressSnapshot {
  date: string;
  weight: number;
  bodyFat: number;
  fitnessLevel: number;
  strengthScore: number;
  consistencyScore: number;
  nutritionScore: number;
}

export interface StrengthMetrics {
  labels: string[];
  benchPress: number[];
  squat: number[];
  deadlift: number[];
  overheadPress: number[];
}

export interface BodyComposition {
  labels: string[];
  weight: number[];
  bodyFat: number[];
  muscleMass: number[];
}

export interface TrainingHeatmap {
  date: string;
  intensity: number; // 0-4
  type: 'workout' | 'rest' | 'active_recovery';
}

export interface RadarData {
  labels: string[];
  values: number[];
}
