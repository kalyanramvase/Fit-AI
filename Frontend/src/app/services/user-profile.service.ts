import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserProfile, Injury } from '../models/user-profile.model';
export type { UserProfile, Injury };
import { API_BASE_URL } from '../config/api.config';

export const SPORTS_LIST = [
  { name: 'Cricket', icon: 'sports_cricket' },
  { name: 'Football', icon: 'sports_soccer' },
  { name: 'Basketball', icon: 'sports_basketball' },
  { name: 'Swimming', icon: 'pool' },
  { name: 'Tennis', icon: 'sports_tennis' },
  { name: 'Boxing', icon: 'sports_mma' },
  { name: 'MMA', icon: 'sports_martial_arts' },
  { name: 'Running', icon: 'directions_run' },
  { name: 'Cycling', icon: 'directions_bike' },
  { name: 'Gym / Bodybuilding', icon: 'fitness_center' },
  { name: 'Yoga', icon: 'self_improvement' },
  { name: 'Badminton', icon: 'sports_tennis' },
  { name: 'Volleyball', icon: 'sports_volleyball' },
  { name: 'Weightlifting', icon: 'fitness_center' },
  { name: 'Athletics', icon: 'directions_run' },
  { name: 'Kabaddi', icon: 'sports_kabaddi' }
];

export const GOALS_LIST = [
  'Muscle Gain',
  'Weight Loss',
  'Endurance',
  'Flexibility',
  'Sport Performance',
  'Injury Recovery',
  'General Fitness',
  'Competition Prep'
];

const DEFAULT_PROFILE: UserProfile = {
  id: 'user-001',
  name: 'Demo User',
  email: 'demo@fitness.com',
  avatar: 'D',
  age: 25,
  gender: 'male',
  height: 175,
  weight: 72,
  bodyFatPercent: 18,
  sport: '',
  sportIcon: '',
  goals: [],
  injuries: [],
  fitnessLevel: 0,
  memberSince: '2026-01-15',
  units: 'metric',
  onboarded: false,
  competitionMode: false,
  dailyWaterTarget: 3000,
  dailyCalorieTarget: 2200
};

@Injectable({ providedIn: 'root' })
export class UserProfileService {
  private apiUrl = `${API_BASE_URL}/profile`;
  private profileSubject = new BehaviorSubject<UserProfile>(DEFAULT_PROFILE);
  public profile$ = this.profileSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadFromStorage();
    this.fetchProfileFromBackend();
  }

  private fetchProfileFromBackend(): void {
    this.http.get<UserProfile>(this.apiUrl).subscribe({
      next: (profile) => {
        this.profileSubject.next(profile);
        this.saveToStorage();
      },
      error: () => {}
    });
  }

  private loadFromStorage(): void {
    const stored = localStorage.getItem('fitai_profile');
    if (stored) {
      try {
        const profile = JSON.parse(stored);
        this.profileSubject.next({ ...DEFAULT_PROFILE, ...profile });
      } catch {
        this.profileSubject.next(DEFAULT_PROFILE);
      }
    }
  }

  private saveToStorage(): void {
    localStorage.setItem('fitai_profile', JSON.stringify(this.profileSubject.value));
  }

  getProfile(): UserProfile {
    return this.profileSubject.value;
  }

  isOnboarded(): boolean {
    return this.profileSubject.value.onboarded;
  }

  saveProfile(profile: Partial<UserProfile>): void {
    const updated = { ...this.profileSubject.value, ...profile };
    this.profileSubject.next(updated);
    this.saveToStorage();

    this.http.put<UserProfile>(this.apiUrl, updated).subscribe({
      next: (savedProfile) => {
        this.profileSubject.next(savedProfile);
        this.saveToStorage();
      },
      error: () => {}
    });
  }

  completeOnboarding(data: {
    sport: string;
    sportIcon: string;
    age: number;
    gender: 'male' | 'female' | 'other';
    height: number;
    weight: number;
    bodyFatPercent: number;
    goals: string[];
    injuries: Injury[];
  }): void {
    const calorieTarget = this.calculateCalorieTarget(data.weight, data.height, data.age, data.gender, data.goals);
    const fitnessLevel = this.calculateFitnessLevel(data);
    this.saveProfile({
      ...data,
      onboarded: true,
      fitnessLevel,
      dailyCalorieTarget: calorieTarget
    });
  }

  updateBiometrics(data: { height?: number; weight?: number; bodyFatPercent?: number; age?: number }): void {
    this.saveProfile(data);
  }

  reportInjury(injury: Omit<Injury, 'id' | 'dateReported' | 'isActive'>): void {
    const profile = this.getProfile();
    const newInjury: Injury = {
      ...injury,
      id: 'inj-' + Date.now(),
      dateReported: new Date().toISOString(),
      isActive: true
    };
    this.saveProfile({
      injuries: [...profile.injuries, newInjury]
    });
  }

  resolveInjury(injuryId: string): void {
    const profile = this.getProfile();
    this.saveProfile({
      injuries: profile.injuries.map(i =>
        i.id === injuryId ? { ...i, isActive: false } : i
      )
    });
  }

  getActiveInjuries(): Injury[] {
    return this.getProfile().injuries.filter(i => i.isActive);
  }

  changeSport(sport: string, sportIcon: string): void {
    this.saveProfile({ sport, sportIcon });
  }

  toggleCompetitionMode(): void {
    const profile = this.getProfile();
    this.saveProfile({ competitionMode: !profile.competitionMode });
  }

  private calculateCalorieTarget(weight: number, height: number, age: number, gender: string, goals: string[]): number {
    // Mifflin-St Jeor formula
    let bmr = 10 * weight + 6.25 * height - 5 * age;
    bmr += gender === 'male' ? 5 : -161;
    let multiplier = 1.55; // moderate activity
    if (goals.includes('Muscle Gain')) multiplier = 1.7;
    if (goals.includes('Weight Loss')) multiplier = 1.3;
    if (goals.includes('Endurance')) multiplier = 1.8;
    return Math.round(bmr * multiplier);
  }

  private calculateFitnessLevel(data: { weight: number; height: number; bodyFatPercent: number; goals: string[] }): number {
    let score = 50;
    const bmi = data.weight / ((data.height / 100) ** 2);
    if (bmi >= 18.5 && bmi <= 24.9) score += 15;
    else if (bmi >= 25 && bmi <= 29.9) score += 5;
    if (data.bodyFatPercent < 20) score += 15;
    else if (data.bodyFatPercent < 25) score += 8;
    if (data.goals.length > 0) score += 10;
    return Math.min(score, 100);
  }
}
