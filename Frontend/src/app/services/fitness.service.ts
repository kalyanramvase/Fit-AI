import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, catchError } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { FitnessStats } from '../models/fitness.model';
import { API_BASE_URL } from '../config/api.config';

@Injectable({ providedIn: 'root' })
export class FitnessService {
  private apiUrl = `${API_BASE_URL}/fitness`;

  constructor(private http: HttpClient) {}

  getOverviewStats(): Observable<FitnessStats> {
    return this.http.get<FitnessStats>(`${this.apiUrl}/stats`).pipe(
      catchError(() => of({
        steps: 8540,
        caloriesBurned: 1240,
        heartRate: 72,
        activeMinutes: 45
      }).pipe(delay(500)))
    );
  }

  analyzeHealth(request: any): Observable<any> {
    return this.http.post<any>(`${API_BASE_URL}/v1/health-analysis`, request);
  }
}
