export interface DailyLog {
  id?: string;
  userId: string;
  date: string;
  weight: number;
  sleepHours: number;
  sleepQuality: 'excellent' | 'good' | 'fair' | 'poor';
  heartRate: number;
  hrv: number;
  bloodPressure: string;
  mood: string;
  notes: string;
  waterGlasses: number;
  workoutCompleted: boolean;
  mealsLogged: number;
  caloriesConsumed: number;
  stepsCount: number;
}
