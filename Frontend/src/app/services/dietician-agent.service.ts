import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { UserProfileService } from './user-profile.service';
import {
  MealItem,
  MealPlan,
  FoodLogEntry,
  GroceryItem,
  NutritionAnalysis
} from '../models/ai-coach.model';
export type {
  MealItem,
  MealPlan,
  FoodLogEntry,
  GroceryItem,
  NutritionAnalysis
};
import { API_BASE_URL } from '../config/api.config';

const MEAL_DATABASE: { breakfast: MealItem[]; lunch: MealItem[]; dinner: MealItem[]; snack: MealItem[]; recovery: MealItem[] } = {
  breakfast: [
    { id: 'b1', name: 'Oatmeal with Banana & Honey', calories: 350, protein: 12, carbs: 58, fat: 8, fiber: 6, portion: '1 bowl', category: 'breakfast', isRecovery: false, instructions: 'Bring water or milk to a boil. Add rolled oats and simmer for 5 mins. Top with sliced banana and a drizzle of organic honey.' },
    { id: 'b2', name: 'Egg White Omelette with Spinach', calories: 280, protein: 28, carbs: 8, fat: 14, fiber: 2, portion: '3 eggs', category: 'breakfast', isRecovery: false, instructions: 'Whisk egg whites with a pinch of salt. Sauté baby spinach in a pan, pour in egg whites, and cook until solid. Fold and serve.' },
    { id: 'b3', name: 'Greek Yogurt Parfait', calories: 310, protein: 22, carbs: 38, fat: 9, fiber: 4, portion: '1 cup', category: 'breakfast', isRecovery: false, instructions: 'Layer Greek yogurt, mixed organic berries, and low-sugar granola in a glass or bowl. Serve chilled.' },
    { id: 'b4', name: 'Whole Wheat Toast with Avocado', calories: 320, protein: 10, carbs: 35, fat: 16, fiber: 8, portion: '2 slices', category: 'breakfast', isRecovery: false, instructions: 'Toast whole wheat bread. Mash ripe avocado with lemon juice, salt, and pepper, then spread evenly over the warm toast.' },
    { id: 'b5', name: 'Protein Smoothie Bowl', calories: 380, protein: 30, carbs: 45, fat: 10, fiber: 5, portion: '1 bowl', category: 'breakfast', isRecovery: false, instructions: 'Blend whey/plant protein powder, frozen berries, spinach, and almond milk. Pour into a bowl and top with chia seeds.' }
  ],
  lunch: [
    { id: 'l1', name: 'Grilled Chicken Breast with Quinoa', calories: 520, protein: 42, carbs: 48, fat: 14, fiber: 6, portion: '200g chicken + 1 cup quinoa', category: 'lunch', isRecovery: false, instructions: 'Season chicken breast with herbs and grill for 6-7 mins per side. Serve alongside cooked quinoa and steamed asparagus.' },
    { id: 'l2', name: 'Salmon with Brown Rice & Veggies', calories: 580, protein: 38, carbs: 55, fat: 20, fiber: 7, portion: '180g salmon + 1 cup rice', category: 'lunch', isRecovery: false, instructions: 'Sear salmon skin-down in a hot pan. Pair with cooked brown rice and pan-roasted broccoli florets.' },
    { id: 'l3', name: 'Turkey & Vegetable Stir-Fry', calories: 450, protein: 35, carbs: 40, fat: 16, fiber: 8, portion: '1 plate', category: 'lunch', isRecovery: false, instructions: 'Sauté lean ground turkey with bell peppers, snap peas, and onions in sesame oil. Drizzle with low-sodium soy sauce.' },
    { id: 'l4', name: 'Lentil & Chickpea Curry with Rice', calories: 510, protein: 22, carbs: 72, fat: 12, fiber: 14, portion: '1 bowl + 1 cup rice', category: 'lunch', isRecovery: false, instructions: 'Simmer red lentils and chickpeas in a coconut-curry tomato broth. Serve hot over basmati rice.' },
    { id: 'l5', name: 'Lean Beef Bowl with Sweet Potato', calories: 550, protein: 40, carbs: 52, fat: 18, fiber: 6, portion: '180g beef + 1 sweet potato', category: 'lunch', isRecovery: false, instructions: 'Sauté lean ground beef with garlic. Serve over baked sweet potato cubes with a side of mixed greens.' }
  ],
  dinner: [
    { id: 'd1', name: 'Baked Fish with Roasted Vegetables', calories: 420, protein: 35, carbs: 30, fat: 16, fiber: 8, portion: '200g fish + veggies', category: 'dinner', isRecovery: false, instructions: 'Season cod or sea bass fillet with lemon and dill. Bake at 200°C for 15 mins alongside zucchini and bell peppers.' },
    { id: 'd2', name: 'Tofu & Broccoli Quinoa Bowl', calories: 460, protein: 24, carbs: 62, fat: 14, fiber: 10, portion: '1 large bowl', category: 'dinner', isRecovery: false, instructions: 'Press and cube tofu, then bake until crispy. Toss with sautéed broccoli and cooked quinoa in a light ginger-soy dressing.' },
    { id: 'd3', name: 'Lean Beef Sirloin with Asparagus', calories: 510, protein: 44, carbs: 18, fat: 22, fiber: 4, portion: '200g sirloin + asparagus', category: 'dinner', isRecovery: false, instructions: 'Sear sirloin steak to desired doneness. Roast asparagus in olive oil and garlic, then plate together.' },
    { id: 'd4', name: 'Mediterranean Chickpea Salad', calories: 390, protein: 16, carbs: 48, fat: 12, fiber: 11, portion: '1 large plate', category: 'dinner', isRecovery: false, instructions: 'Toss chickpeas, cucumbers, cherry tomatoes, red onion, kalamata olives, and feta cheese. Dress with olive oil and lemon.' },
    { id: 'd5', name: 'Shrimp & Quinoa Paella', calories: 480, protein: 36, carbs: 54, fat: 12, fiber: 5, portion: '1 plate', category: 'dinner', isRecovery: false, instructions: 'Sauté shrimp with garlic, bell peppers, and peas. Fold in cooked quinoa and saffron spice blend, then simmer briefly.' }
  ],
  snack: [
    { id: 's1', name: 'Mixed Nuts & Dried Berries', calories: 180, protein: 5, carbs: 18, fat: 12, fiber: 3, portion: '1 handful', category: 'snack', isRecovery: false },
    { id: 's2', name: 'Rice Cakes with Peanut Butter', calories: 210, protein: 7, carbs: 24, fat: 10, fiber: 2, portion: '2 rice cakes', category: 'snack', isRecovery: false },
    { id: 's3', name: 'Cottage Cheese with Pineapple', calories: 150, protein: 14, carbs: 15, fat: 4, fiber: 1, portion: '0.5 cup', category: 'snack', isRecovery: false },
    { id: 's4', name: 'Protein Shake & Banana', calories: 280, protein: 26, carbs: 35, fat: 3, fiber: 4, portion: '1 shake + 1 fruit', category: 'snack', isRecovery: false },
    { id: 's5', name: 'Hummus & Baby Carrots', calories: 140, protein: 4, carbs: 16, fat: 7, fiber: 5, portion: '3 tbsp hummus + carrots', category: 'snack', isRecovery: false }
  ],
  recovery: [
    { id: 'r1', name: 'Turmeric Ginger Salmon Bowl', calories: 510, protein: 38, carbs: 40, fat: 18, fiber: 5, portion: '180g salmon bowl', category: 'recovery', isRecovery: true, instructions: 'Glaze salmon with fresh grated ginger and turmeric paste. Bake and serve over baby spinach and wild rice.' },
    { id: 'r2', name: 'Anti-Inflammatory Chicken Soup', calories: 390, protein: 32, carbs: 28, fat: 12, fiber: 4, portion: '2 bowls', category: 'recovery', isRecovery: true, instructions: 'Simmer shredded chicken, carrots, celery, garlic, and turmeric in bone broth for 30 minutes.' },
    { id: 'r3', name: 'Blueberry Avocado Smoothie', calories: 340, protein: 20, carbs: 32, fat: 15, fiber: 8, portion: '1 large cup', category: 'recovery', isRecovery: true, instructions: 'Blend wild blueberries, half an avocado, chia seeds, spinach, and collagen/plant protein powder with coconut water.' }
  ]
};

@Injectable({
  providedIn: 'root'
})
export class DieticianAgentService {
  private apiUrl = `${API_BASE_URL}/dietician`;

  private currentPlanSubject = new BehaviorSubject<MealPlan | null>(null);
  public currentPlan$ = this.currentPlanSubject.asObservable();

  private foodLogsSubject = new BehaviorSubject<FoodLogEntry[]>([]);
  public foodLogs$ = this.foodLogsSubject.asObservable();

  constructor(
    private userProfile: UserProfileService,
    private http: HttpClient
  ) {
    this.loadFromStorage();
    this.fetchStateFromBackend();
  }

  private fetchStateFromBackend(): void {
    const today = new Date().toISOString().split('T')[0];

    this.http.get<MealPlan>(`${this.apiUrl}/plan?date=${today}`).subscribe({
      next: (plan) => {
        if (plan) {
          this.currentPlanSubject.next(plan);
          localStorage.setItem('fitai_meal_plan', JSON.stringify(plan));
        }
      },
      error: () => {}
    });

    this.http.get<FoodLogEntry[]>(`${this.apiUrl}/food-logs`).subscribe({
      next: (logs) => {
        this.foodLogsSubject.next(logs);
        localStorage.setItem('fitai_food_logs', JSON.stringify(logs));
      },
      error: () => {}
    });
  }

  private loadFromStorage(): void {
    const plan = localStorage.getItem('fitai_meal_plan');
    if (plan) {
      const parsed = JSON.parse(plan);
      if (parsed.date === new Date().toISOString().split('T')[0]) {
        this.currentPlanSubject.next(parsed);
      }
    }
    const logs = localStorage.getItem('fitai_food_logs');
    if (logs) this.foodLogsSubject.next(JSON.parse(logs));
  }

  generateMealPlanWithInputs(
    foodPreference: string,
    allergies: string[],
    dietaryRestrictions: string[],
    mealsPerDay: number,
    cookingTime: string,
    budget: string,
    isRecovery = false
  ): Observable<MealPlan> {
    const profile = this.userProfile.getProfile();
    const mealPlanRequest = {
      age: profile.age,
      gender: profile.gender,
      height: profile.height,
      weight: profile.weight,
      sport: profile.sport || 'Fitness',
      fitnessGoals: profile.goals && profile.goals.length > 0 ? profile.goals : ['General Fitness'],
      injuries: profile.injuries ? profile.injuries.map(i => i.bodyPart) : [],
      bodyFatPercent: profile.bodyFatPercent || 18.0,
      fitnessLevel: profile.fitnessLevel || 50.0,
      foodPreference,
      allergies: allergies && allergies.length > 0 ? allergies : [],
      dietaryRestrictions: dietaryRestrictions && dietaryRestrictions.length > 0 ? dietaryRestrictions : [],
      mealsPerDay,
      cookingTime,
      budget
    };

    return this.http.post<MealPlan>(`${API_BASE_URL}/v1/meal-plan`, mealPlanRequest).pipe(
      tap((plan) => {
        if (plan) {
          this.currentPlanSubject.next(plan);
          localStorage.setItem('fitai_meal_plan', JSON.stringify(plan));
        }
      })
    );
  }

  generateMealPlan(isRecovery = false): Observable<MealPlan> {
    return this.generateMealPlanWithInputs('Non-Vegetarian', ['No Allergies'], ['No Restrictions'], 5, 'Quick (15–30 minutes)', 'Moderate', isRecovery);
  }

  generateRecoveryPlan(): Observable<MealPlan> {
    return this.generateMealPlanWithInputs('Non-Vegetarian', ['No Allergies'], ['No Restrictions'], 5, 'Quick (15–30 minutes)', 'Moderate', true);
  }

  getGroceryList(): GroceryItem[] {
    const plan = this.currentPlanSubject.value;
    if (!plan) return [];

    const allMeals = [
      ...plan.breakfast, ...plan.morningSnack, ...plan.lunch,
      ...plan.afternoonSnack, ...plan.dinner, ...(plan.extraSnack || [])
    ];

    const groceryMap = new Map<string, GroceryItem>();
    const categoryMap: Record<string, string> = {
      'Oatmeal': 'Grains', 'Banana': 'Fruits', 'Egg': 'Protein', 'Spinach': 'Vegetables',
      'Yogurt': 'Dairy', 'Chicken': 'Protein', 'Quinoa': 'Grains', 'Salmon': 'Protein',
      'Rice': 'Grains', 'Turkey': 'Protein', 'Lentil': 'Legumes', 'Fish': 'Protein',
      'Paneer': 'Dairy', 'Tofu': 'Protein', 'Nuts': 'Snacks', 'Apple': 'Fruits',
      'Avocado': 'Vegetables', 'Sweet Potato': 'Vegetables', 'Honey': 'Sweeteners',
      'Peanut Butter': 'Spreads', 'Turmeric': 'Spices', 'Ginger': 'Spices'
    };

    allMeals.forEach(meal => {
      const words = meal.name.split(' ');
      words.forEach(word => {
        const cleanWord = word.replace(/[^a-zA-Z]/g, '');
        if (categoryMap[cleanWord]) {
          groceryMap.set(cleanWord, {
            name: cleanWord,
            quantity: meal.portion,
            category: categoryMap[cleanWord],
            checked: false
          });
        }
      });

      if (!groceryMap.has(meal.name)) {
        groceryMap.set(meal.name, {
          name: meal.name,
          quantity: meal.portion,
          category: 'Prepared Meals',
          checked: false
        });
      }
    });

    return Array.from(groceryMap.values());
  }

  logFood(entry: Omit<FoodLogEntry, 'id' | 'timestamp'>): void {
    const newEntry: FoodLogEntry = {
      ...entry,
      id: 'fl-' + Date.now(),
      timestamp: new Date().toISOString()
    };
    const logs = [...this.foodLogsSubject.value, newEntry];
    this.foodLogsSubject.next(logs);
    localStorage.setItem('fitai_food_logs', JSON.stringify(logs));

    this.http.post<FoodLogEntry>(`${this.apiUrl}/food-logs`, newEntry).subscribe({
      error: () => {}
    });
  }

  getNutritionAnalysis(): NutritionAnalysis {
    const profile = this.userProfile.getProfile();
    const plan = this.currentPlanSubject.value;
    const logs = this.foodLogsSubject.value;
    const todayLogs = logs.filter(l => l.date === new Date().toISOString().split('T')[0]);

    const actualCal = todayLogs.reduce((s, l) => s + l.calories, 0) || (plan?.totalCalories || 0) * 0.8;
    const actualProtein = todayLogs.reduce((s, l) => s + l.protein, 0) || (plan?.totalProtein || 0) * 0.75;
    const actualCarbs = todayLogs.reduce((s, l) => s + l.carbs, 0) || (plan?.totalCarbs || 0) * 0.85;
    const actualFat = todayLogs.reduce((s, l) => s + l.fat, 0) || (plan?.totalFat || 0) * 0.9;

    const targetProtein = Math.round(profile.weight * 1.8);
    const targetCarbs = Math.round(profile.dailyCalorieTarget * 0.45 / 4);
    const targetFat = Math.round(profile.dailyCalorieTarget * 0.25 / 9);

    const adherence = Math.round(
      (Math.min(actualCal / profile.dailyCalorieTarget, 1) * 40) +
      (Math.min(actualProtein / targetProtein, 1) * 30) +
      (Math.min(actualCarbs / targetCarbs, 1) * 15) +
      (Math.min(actualFat / targetFat, 1) * 15)
    );

    let feedback = '';
    if (adherence >= 85) feedback = 'Excellent nutrition today! You\'re hitting your macro targets consistently. Keep it up!';
    else if (adherence >= 70) feedback = 'Good progress! Try to increase your protein intake slightly to optimize muscle recovery.';
    else if (adherence >= 50) feedback = 'Fair day. Consider adding more protein-rich snacks and staying hydrated. Your carb intake looks solid.';
    else feedback = 'Let\'s improve tomorrow! Focus on hitting your calorie target first, then dial in the macros. Start with a protein-rich breakfast.';

    return {
      date: new Date().toISOString().split('T')[0],
      targetCalories: profile.dailyCalorieTarget,
      actualCalories: Math.round(actualCal),
      targetProtein,
      actualProtein: Math.round(actualProtein),
      targetCarbs,
      actualCarbs: Math.round(actualCarbs),
      targetFat,
      actualFat: Math.round(actualFat),
      adherenceScore: adherence,
      feedback
    };
  }

  getNutritionHistory(): { labels: string[]; calories: number[]; protein: number[]; adherence: number[] } {
    return {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      calories: [2100, 2250, 1980, 2300, 2150, 2400, 2200],
      protein: [130, 145, 120, 155, 140, 160, 135],
      adherence: [78, 82, 70, 88, 80, 92, 85]
    };
  }

  getWeeklyAdherence(): number {
    const history = this.getNutritionHistory();
    return Math.round(history.adherence.reduce((s, v) => s + v, 0) / history.adherence.length);
  }

  private selectMeals(pool: MealItem[], count: number): MealItem[] {
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }
}
