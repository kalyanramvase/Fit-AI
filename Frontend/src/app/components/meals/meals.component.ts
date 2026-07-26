import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { DieticianAgentService, MealPlan, MealItem, GroceryItem, NutritionAnalysis, FoodLogEntry } from '../../services/dietician-agent.service';
import { UserProfileService, UserProfile } from '../../services/user-profile.service';

@Component({
  selector: 'app-meals',
  standalone: true,
  imports: [CommonModule, FormsModule, BaseChartDirective],
  templateUrl: './meals.component.html',
  styleUrl: './meals.component.css'
})
export class MealsComponent implements OnInit {
  tabs = [
    { id: 'plan', label: 'Daily Plan', icon: 'restaurant_menu' },
    { id: 'macros', label: 'Macros', icon: 'pie_chart' },
    { id: 'grocery', label: 'Grocery List', icon: 'shopping_cart' },
    { id: 'log', label: 'Food Log', icon: 'edit_note' },
    { id: 'graph', label: 'Nutrition Graph', icon: 'show_chart' }
  ];
  activeTab = 'plan';
  mealPlan: MealPlan | null = null;
  isLoading = false;
  showResult = false;
  showSuccess = false;

  profile: UserProfile | null = null;
  groceryList: GroceryItem[] = [];
  nutritionAnalysis: NutritionAnalysis | null = null;
  foodLogs: FoodLogEntry[] = [];
  mealSections: { label: string; icon: string; items: MealItem[] }[] = [];
  nutritionBars: { label: string; actual: number; target: number; unit: string; percent: number; color: string }[] = [];

  // Form Inputs
  foodPreference = 'Non-Vegetarian';
  mealsPerDay = 5;
  cookingTime = 'Quick (15–30 minutes)';
  budget = 'Moderate';

  availableAllergies = ['No Allergies', 'Peanuts', 'Milk/Dairy', 'Eggs', 'Fish', 'Shellfish', 'Soy', 'Wheat/Gluten', 'Other'];
  selectedAllergies: string[] = ['No Allergies'];

  availableRestrictions = ['No Restrictions', 'Low Sugar', 'Low Sodium', 'Gluten-Free', 'Dairy-Free', 'High Protein', 'Other'];
  selectedRestrictions: string[] = ['No Restrictions'];

  // Food Log variables
  logMealType = 'Breakfast';
  logFoodName = '';
  logCalories = 0;
  logProtein = 0;
  logCarbs = 0;
  logFat = 0;

  // Chart configuration data
  doughnutData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Protein', 'Carbs', 'Fat'],
    datasets: [{ data: [30, 50, 20], backgroundColor: ['#3b82f6', '#14b8a6', '#ec4899'] }]
  };

  nutritionChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      { data: [], label: 'Calories', borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.1)', fill: true, tension: 0.4 },
      { data: [], label: 'Adherence %', borderColor: '#14b8a6', backgroundColor: 'rgba(20,184,166,0.1)', fill: true, tension: 0.4, yAxisID: 'y1' }
    ]
  };
  chartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true, maintainAspectRatio: false,
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#6b7280' } },
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#6b7280' }, position: 'left' },
      y1: { grid: { display: false }, ticks: { color: '#6b7280' }, position: 'right', min: 0, max: 100 }
    },
    plugins: { legend: { labels: { color: '#9ca3af' } } }
  };

  constructor(private dietAgent: DieticianAgentService, private userProfile: UserProfileService) {}

  ngOnInit(): void {
    this.profile = this.userProfile.getProfile();
    this.dietAgent.currentPlan$.subscribe(p => {
      this.mealPlan = p;
      if (p) {
        this.buildSections(p);
        this.showResult = true; // Auto-transition to results view if plan exists
      }
    });
    this.dietAgent.foodLogs$.subscribe(l => this.foodLogs = l.slice().reverse());
    this.loadAnalysis();
    this.loadNutritionGraph();
  }

  toggleViewMode(): void {
    this.showResult = !this.showResult;
  }

  toggleAllergy(allergy: string): void {
    if (allergy === 'No Allergies') {
      this.selectedAllergies = ['No Allergies'];
      return;
    }
    
    // Remove "No Allergies" if specific allergy selected
    this.selectedAllergies = this.selectedAllergies.filter(a => a !== 'No Allergies');
    
    const idx = this.selectedAllergies.indexOf(allergy);
    if (idx >= 0) {
      this.selectedAllergies.splice(idx, 1);
      if (this.selectedAllergies.length === 0) {
        this.selectedAllergies = ['No Allergies'];
      }
    } else {
      this.selectedAllergies.push(allergy);
    }
  }

  isAllergySelected(allergy: string): boolean {
    return this.selectedAllergies.includes(allergy);
  }

  toggleRestriction(restriction: string): void {
    if (restriction === 'No Restrictions') {
      this.selectedRestrictions = ['No Restrictions'];
      return;
    }

    this.selectedRestrictions = this.selectedRestrictions.filter(r => r !== 'No Restrictions');
    
    const idx = this.selectedRestrictions.indexOf(restriction);
    if (idx >= 0) {
      this.selectedRestrictions.splice(idx, 1);
      if (this.selectedRestrictions.length === 0) {
        this.selectedRestrictions = ['No Restrictions'];
      }
    } else {
      this.selectedRestrictions.push(restriction);
    }
  }

  isRestrictionSelected(restriction: string): boolean {
    return this.selectedRestrictions.includes(restriction);
  }

  generatePlan(): void {
    this.isLoading = true;
    this.dietAgent.generateMealPlanWithInputs(
      this.foodPreference,
      this.selectedAllergies,
      this.selectedRestrictions,
      this.mealsPerDay,
      this.cookingTime,
      this.budget
    ).subscribe((plan) => {
      this.isLoading = false;
      this.showSuccess = true;
      this.showResult = true;
      this.groceryList = this.dietAgent.getGroceryList();
      this.loadAnalysis();
      this.loadNutritionGraph();
      setTimeout(() => this.showSuccess = false, 4000);
    });
  }

  generateRecoveryPlan(): void {
    this.isLoading = true;
    this.dietAgent.generateMealPlanWithInputs(
      this.foodPreference,
      this.selectedAllergies,
      this.selectedRestrictions,
      this.mealsPerDay,
      this.cookingTime,
      this.budget,
      true
    ).subscribe(() => {
      this.isLoading = false;
      this.showSuccess = true;
      this.showResult = true;
      this.groceryList = this.dietAgent.getGroceryList();
      this.loadAnalysis();
      this.loadNutritionGraph();
      setTimeout(() => this.showSuccess = false, 4000);
    });
  }

  toggleGrocery(index: number): void {
    this.groceryList[index].checked = !this.groceryList[index].checked;
  }

  addFoodLog(): void {
    if (!this.logFoodName) return;
    this.dietAgent.logFood({
      date: new Date().toISOString().split('T')[0],
      mealType: this.logMealType,
      foodName: this.logFoodName,
      calories: this.logCalories,
      protein: this.logProtein,
      carbs: this.logCarbs,
      fat: this.logFat
    });
    this.logFoodName = '';
    this.logCalories = 0;
    this.logProtein = 0;
    this.logCarbs = 0;
    this.logFat = 0;
    this.loadAnalysis();
  }

  private buildSections(p: MealPlan): void {
    this.mealSections = [
      { label: 'Breakfast', icon: 'wb_sunny', items: p.breakfast },
      { label: 'Morning Snack', icon: 'coffee', items: p.morningSnack },
      { label: 'Lunch', icon: 'restaurant', items: p.lunch },
      { label: 'Afternoon Snack', icon: 'local_cafe', items: p.afternoonSnack },
      { label: 'Dinner', icon: 'nightlight', items: p.dinner }
    ];
    if (p.extraSnack && p.extraSnack.length > 0) {
      this.mealSections.push({ label: 'Evening Snack', icon: 'bedtime', items: p.extraSnack });
    }
    // Filter empty sections based on mealsPerDay count
    this.mealSections = this.mealSections.filter(sec => sec.items.length > 0);

    this.doughnutData.datasets[0].data = [p.totalProtein, p.totalCarbs, p.totalFat];
    this.groceryList = this.dietAgent.getGroceryList();
  }

  private loadAnalysis(): void {
    this.nutritionAnalysis = this.dietAgent.getNutritionAnalysis();
    if (this.nutritionAnalysis) {
      const a = this.nutritionAnalysis;
      this.nutritionBars = [
        { label: 'Calories', actual: a.actualCalories, target: a.targetCalories, unit: ' kcal', percent: Math.min((a.actualCalories / a.targetCalories) * 100, 100), color: 'var(--primary-color)' },
        { label: 'Protein', actual: a.actualProtein, target: a.targetProtein, unit: 'g', percent: Math.min((a.actualProtein / a.targetProtein) * 100, 100), color: 'var(--chart-blue)' },
        { label: 'Carbs', actual: a.actualCarbs, target: a.targetCarbs, unit: 'g', percent: Math.min((a.actualCarbs / a.targetCarbs) * 100, 100), color: 'var(--accent-color)' },
        { label: 'Fat', actual: a.actualFat, target: a.targetFat, unit: 'g', percent: Math.min((a.actualFat / a.targetFat) * 100, 100), color: 'var(--chart-pink)' }
      ];
    }
  }

  private loadNutritionGraph(): void {
    const history = this.dietAgent.getNutritionHistory();
    this.nutritionChartData.labels = history.labels;
    this.nutritionChartData.datasets[0].data = history.calories;
    this.nutritionChartData.datasets[1].data = history.adherence;
  }
}
