import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, catchError } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { MacroNutrients, Meal } from '../models/diet.model';
export type { MacroNutrients, Meal };
import { API_BASE_URL } from '../config/api.config';

@Injectable({ providedIn: 'root' })
export class DietService {
  private apiUrl = `${API_BASE_URL}/diet`;

  constructor(private http: HttpClient) {}

  getDailyMacros(): Observable<MacroNutrients> {
    return this.http.get<MacroNutrients>(`${this.apiUrl}/macros`).pipe(
      catchError(() => of({
        protein: 120,
        carbs: 200,
        fat: 65,
        totalCalories: 1865
      }).pipe(delay(500)))
    );
  }

  getTodayMeals(): Observable<Meal[]> {
    return this.http.get<Meal[]>(`${this.apiUrl}/meals/today`).pipe(
      catchError(() => of([
        { id: '1', type: 'Breakfast', name: 'Oatmeal & Eggs', calories: 450, protein: 25, carbs: 50, fat: 15 },
        { id: '2', type: 'Lunch', name: 'Chicken Salad', calories: 550, protein: 45, carbs: 20, fat: 30 },
        { id: '3', type: 'Dinner', name: 'Salmon & Quinoa', calories: 650, protein: 40, carbs: 60, fat: 25 }
      ]).pipe(delay(500)))
    );
  }
}
