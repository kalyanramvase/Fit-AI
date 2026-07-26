import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, catchError, tap } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { DailyLog } from '../models/daily-log.model';
export type { DailyLog };
import { API_BASE_URL } from '../config/api.config';

@Injectable({ providedIn: 'root' })
export class DailyLogService {
  private apiUrl = `${API_BASE_URL}/daily-logs`;
  private logs: DailyLog[] = [];

  constructor(private http: HttpClient) {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    const stored = localStorage.getItem('fitai_daily_logs');
    if (stored) {
      this.logs = JSON.parse(stored);
    } else {
      this.logs = this.generateSampleLogs();
      this.saveToStorage();
    }
  }

  private saveToStorage(): void {
    localStorage.setItem('fitai_daily_logs', JSON.stringify(this.logs));
  }

  getLogs(): Observable<DailyLog[]> {
    return this.http.get<DailyLog[]>(this.apiUrl).pipe(
      catchError(() => of(this.logs).pipe(delay(300)))
    );
  }

  getLogByDate(date: string): DailyLog | undefined {
    // Keep local check as synchronous helper or we can also fetch from server
    return this.logs.find(l => l.date === date);
  }

  getLogsForMonth(year: number, month: number): DailyLog[] {
    return this.logs.filter(l => {
      const d = new Date(l.date);
      return d.getFullYear() === year && d.getMonth() === month;
    });
  }

  addLog(log: DailyLog): Observable<DailyLog> {
    return this.http.post<DailyLog>(this.apiUrl, log).pipe(
      tap(newLog => {
        this.logs.unshift(newLog);
        this.saveToStorage();
      }),
      catchError(() => {
        const newLog = { ...log, id: 'log-' + Date.now() };
        this.logs.unshift(newLog);
        this.saveToStorage();
        return of(newLog).pipe(delay(300));
      })
    );
  }

  getWeeklyStats(): { avgSleep: number; avgHeartRate: number; avgWater: number; workoutDays: number } {
    const recent = this.logs.slice(0, 7);
    return {
      avgSleep: Math.round(recent.reduce((s, l) => s + l.sleepHours, 0) / recent.length * 10) / 10,
      avgHeartRate: Math.round(recent.reduce((s, l) => s + l.heartRate, 0) / recent.length),
      avgWater: Math.round(recent.reduce((s, l) => s + l.waterGlasses, 0) / recent.length),
      workoutDays: recent.filter(l => l.workoutCompleted).length
    };
  }

  getActivityCalendar(): { date: string; hasWorkout: boolean; hasMeals: boolean; waterMet: boolean; sleepGood: boolean }[] {
    return this.logs.map(l => ({
      date: l.date,
      hasWorkout: l.workoutCompleted,
      hasMeals: l.mealsLogged >= 3,
      waterMet: l.waterGlasses >= 8,
      sleepGood: l.sleepHours >= 7
    }));
  }

  private generateSampleLogs(): DailyLog[] {
    const logs: DailyLog[] = [];
    const moods = ['Excellent', 'Good', 'Average', 'Good', 'Excellent'];
    const sleepQualities: ('excellent' | 'good' | 'fair' | 'poor')[] = ['good', 'excellent', 'fair', 'good', 'excellent'];

    for (let i = 30; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayOfWeek = date.getDay();

      logs.push({
        id: 'log-' + (30 - i),
        userId: 'user-001',
        date: date.toISOString().split('T')[0],
        weight: 72 - (30 - i) * 0.05,
        sleepHours: 6.5 + Math.random() * 2,
        sleepQuality: sleepQualities[i % sleepQualities.length],
        heartRate: 60 + Math.round(Math.random() * 15),
        hrv: 40 + Math.round(Math.random() * 20),
        bloodPressure: `${115 + Math.round(Math.random() * 10)}/${72 + Math.round(Math.random() * 8)}`,
        mood: moods[i % moods.length],
        notes: '',
        waterGlasses: 6 + Math.round(Math.random() * 6),
        workoutCompleted: dayOfWeek !== 0 && Math.random() > 0.2,
        mealsLogged: Math.round(2 + Math.random() * 2),
        caloriesConsumed: 1800 + Math.round(Math.random() * 600),
        stepsCount: 5000 + Math.round(Math.random() * 8000)
      });
    }
    return logs;
  }
}
