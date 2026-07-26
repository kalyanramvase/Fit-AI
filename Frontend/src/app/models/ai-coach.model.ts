export interface MealItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  portion: string;
  category: string;
  isRecovery: boolean;
  instructions?: string;
}

export interface MealPlan {
  id: string;
  date: string;
  breakfast: MealItem[];
  morningSnack: MealItem[];
  lunch: MealItem[];
  afternoonSnack: MealItem[];
  dinner: MealItem[];
  extraSnack?: MealItem[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  totalFiber: number;
  sport: string;
  goal: string;
  isRecoveryPlan: boolean;
  foodPreference: string;
  mealsPerDay: number;
  cookingTime: string;
  budget: string;
  dailyWater: number;
  dietitianInsights: string;
  hydrationGuidance: string;
  aiSummary: string;
  allergies: string[];
  dietaryRestrictions: string[];
}

export interface FoodLogEntry {
  id: string;
  date: string;
  mealType: string;
  foodName: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  timestamp: string;
}

export interface GroceryItem {
  name: string;
  quantity: string;
  category: string;
  checked: boolean;
}

export interface NutritionAnalysis {
  date: string;
  targetCalories: number;
  actualCalories: number;
  targetProtein: number;
  actualProtein: number;
  targetCarbs: number;
  actualCarbs: number;
  targetFat: number;
  actualFat: number;
  adherenceScore: number;
  feedback: string;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  sets: number;
  reps: number;
  restSeconds: number;
  durationMinutes?: number;
  videoId: string;
  instructions: string[];
  equipment: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  completed: boolean;
  performanceNotes?: string;
}

export interface WeeklyScheduleDay {
  dayNum: number;
  workoutFocus: string;
  workoutDuration: number;
  exercises: Exercise[];
  isRest: boolean;
  recoveryRecommendations: string;
}

export interface WorkoutPlanSummary {
  totalWorkoutDuration: number;
  totalExercises: number;
  targetMuscleGroups: string[];
  estimatedIntensity: string;
  equipmentUsed: string[];
}

export interface ProgressionRecommendations {
  increaseSets: string;
  increaseReps: string;
  increaseIntensity: string;
  recovery: string;
}

export interface InjurySafetyPrecautions {
  precautions: string[];
  exercisesToAvoid: string[];
  safeAlternatives: string[];
  formGuidance: string;
}

export interface DailyWorkoutPlan {
  id: string;
  date: string;
  focusArea: string;
  focusIcon: string;
  totalDuration: number;
  caloriesBurn: number;
  exercises: Exercise[];
  completed: boolean;
  sport: string;
  goal: string;
  warmup: string;
  cooldown: string;
  trainingDaysPerWeek: number;
  workoutDurationRange: string;
  trainingPreference: string;
  focusAreas: string[];
  equipment: string[];
  planName: string;
  trainingLevel: string;
  weeklySchedule: WeeklyScheduleDay[];
  warmupDetail: { name: string; duration: string; instructions: string };
  cooldownDetail: { name: string; duration: string; instructions: string };
  summary: WorkoutPlanSummary;
  safety: InjurySafetyPrecautions;
  progression: ProgressionRecommendations;
  aiCoachSummary: string;
}

export interface WorkoutLog {
  id: string;
  date: string;
  planId: string;
  focusArea: string;
  exercisesCompleted: number;
  totalExercises: number;
  duration: number;
  caloriesBurned: number;
  performanceRating: number;
  notes: string;
}

export interface WaterLog {
  date: string;
  glasses: number;
  target: number;
}
