export interface MacroNutrients {
  protein: number;
  carbs: number;
  fat: number;
  totalCalories: number;
}

export interface Meal {
  id: string;
  type: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}
