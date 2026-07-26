import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { UserProfileService } from './user-profile.service';
import {
  ProgressSnapshot,
  StrengthMetrics,
  BodyComposition,
  TrainingHeatmap,
  RadarData
} from '../models/progress.model';
export type {
  ProgressSnapshot,
  StrengthMetrics,
  BodyComposition,
  TrainingHeatmap,
  RadarData
};
import { API_BASE_URL } from '../config/api.config';

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private apiUrl = `${API_BASE_URL}/progress`;

  private strengthMetrics: StrengthMetrics = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    benchPress: [60, 65, 67, 70, 72, 75, 80],
    squat: [80, 85, 90, 92, 95, 100, 105],
    deadlift: [100, 105, 110, 112, 118, 120, 130],
    overheadPress: [35, 38, 40, 42, 42, 45, 48]
  };

  private bodyComp: BodyComposition = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    weight: [75, 74, 74, 73, 72, 71.5, 72],
    bodyFat: [22, 21, 20.5, 20, 19, 18.5, 18],
    muscleMass: [55, 55, 55, 55, 55, 55, 55]
  };

  private heatmap: TrainingHeatmap[] = [];
  private consistency = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
    workoutDays: [4, 5, 3, 5, 6, 4, 5, 5],
    targetDays: [5, 5, 5, 5, 6, 5, 5, 5]
  };

  private nutritionAdherence = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
    adherence: [72, 78, 75, 82, 85, 80, 88, 85]
  };

  private performanceGrowth = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    performance: [45, 52, 58, 63, 68, 74, 80]
  };

  private snapshots: ProgressSnapshot[] = [];

  constructor(
    private http: HttpClient,
    private userProfile: UserProfileService
  ) {
    this.heatmap = this.generateTrainingHeatmap();
    this.snapshots = this.generateProgressSnapshots();
    this.loadDataFromBackend();
  }

  private loadDataFromBackend(): void {
    this.http.get<StrengthMetrics>(`${this.apiUrl}/strength`).subscribe({
      next: (data) => this.strengthMetrics = data,
      error: () => {}
    });

    this.http.get<BodyComposition>(`${this.apiUrl}/composition`).subscribe({
      next: (data) => this.bodyComp = data,
      error: () => {}
    });

    this.http.get<TrainingHeatmap[]>(`${this.apiUrl}/heatmap`).subscribe({
      next: (data) => this.heatmap = data,
      error: () => {}
    });

    this.http.get<{ labels: string[]; workoutDays: number[]; targetDays: number[] }>(`${this.apiUrl}/consistency`).subscribe({
      next: (data) => this.consistency = data,
      error: () => {}
    });

    this.http.get<{ labels: string[]; adherence: number[] }>(`${this.apiUrl}/nutrition`).subscribe({
      next: (data) => this.nutritionAdherence = data,
      error: () => {}
    });

    this.http.get<ProgressSnapshot[]>(`${this.apiUrl}/snapshots`).subscribe({
      next: (data) => this.snapshots = data,
      error: () => {}
    });

    this.http.get<{ labels: string[]; performance: number[] }>(`${this.apiUrl}/performance`).subscribe({
      next: (data) => this.performanceGrowth = data,
      error: () => {}
    });
  }

  getStrengthMetrics(): StrengthMetrics {
    return this.strengthMetrics;
  }

  getBodyComposition(): BodyComposition {
    return this.bodyComp;
  }

  getTrainingHeatmap(): TrainingHeatmap[] {
    return this.heatmap;
  }

  getConsistencyData(): { labels: string[]; workoutDays: number[]; targetDays: number[] } {
    return this.consistency;
  }

  getNutritionAdherence(): { labels: string[]; adherence: number[] } {
    return this.nutritionAdherence;
  }

  getRadarData(): RadarData {
    const profile = this.userProfile.getProfile();
    return {
      labels: ['Strength', 'Endurance', 'Flexibility', 'Nutrition', 'Recovery', 'Consistency'],
      values: [
        Math.min(profile.fitnessLevel + 10, 100),
        Math.min(profile.fitnessLevel - 5, 100),
        Math.min(profile.fitnessLevel - 15, 100),
        78,
        72,
        85
      ]
    };
  }

  getOverallFitnessLevel(): number {
    const profile = this.userProfile.getProfile();
    return profile.fitnessLevel;
  }

  getProgressSnapshots(): ProgressSnapshot[] {
    return this.snapshots;
  }

  getPerformanceGrowth(): { labels: string[]; performance: number[] } {
    return this.performanceGrowth;
  }

  private generateTrainingHeatmap(): TrainingHeatmap[] {
    const heatmap: TrainingHeatmap[] = [];
    const now = new Date();
    for (let i = 90; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      const dayOfWeek = date.getDay();

      let intensity: number;
      let type: 'workout' | 'rest' | 'active_recovery';

      if (dayOfWeek === 0) {
        intensity = 0;
        type = 'rest';
      } else if (dayOfWeek === 3 || dayOfWeek === 6) {
        intensity = Math.random() > 0.3 ? 1 : 2;
        type = 'active_recovery';
      } else {
        intensity = Math.floor(Math.random() * 3) + 2;
        type = 'workout';
      }

      heatmap.push({
        date: date.toISOString().split('T')[0],
        intensity,
        type
      });
    }
    return heatmap;
  }

  private generateProgressSnapshots(): ProgressSnapshot[] {
    const profile = this.userProfile.getProfile();
    const snapshots: ProgressSnapshot[] = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      snapshots.push({
        date: date.toISOString().split('T')[0],
        weight: profile.weight + (6 - i) * 0.3 - 1.8,
        bodyFat: profile.bodyFatPercent + (6 - i) * 0.5 - 3,
        fitnessLevel: Math.round(profile.fitnessLevel - (6 - i) * 5 + 30),
        strengthScore: 60 + i * 3,
        consistencyScore: 70 + Math.round(Math.random() * 15),
        nutritionScore: 65 + Math.round(Math.random() * 20)
      });
    }
    return snapshots;
  }
}
