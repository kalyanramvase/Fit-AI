export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number; // cm
  weight: number; // kg
  bodyFatPercent: number;
  sport: string;
  sportIcon: string;
  goals: string[];
  injuries: Injury[];
  fitnessLevel: number; // 0-100
  memberSince: string;
  units: 'metric' | 'imperial';
  onboarded: boolean;
  competitionMode: boolean;
  dailyWaterTarget: number; // ml
  dailyCalorieTarget: number;
}

export interface Injury {
  id: string;
  bodyPart: string;
  severity: 'mild' | 'moderate' | 'severe';
  description: string;
  dateReported: string;
  isActive: boolean;
}
