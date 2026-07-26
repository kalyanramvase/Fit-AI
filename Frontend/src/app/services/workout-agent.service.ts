import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { UserProfileService } from './user-profile.service';
import {
  Exercise,
  WeeklyScheduleDay,
  WorkoutPlanSummary,
  ProgressionRecommendations,
  InjurySafetyPrecautions,
  DailyWorkoutPlan,
  WorkoutLog,
  WaterLog
} from '../models/ai-coach.model';
export type {
  Exercise,
  WeeklyScheduleDay,
  WorkoutPlanSummary,
  ProgressionRecommendations,
  InjurySafetyPrecautions,
  DailyWorkoutPlan,
  WorkoutLog,
  WaterLog
};
import { API_BASE_URL } from '../config/api.config';

const EXERCISE_DATABASE: Record<string, Exercise[]> = {
  'Chest': [
    { id: 'e1', name: 'Barbell Bench Press', muscleGroup: 'Chest', sets: 4, reps: 10, restSeconds: 90, videoId: 'bench_press', instructions: ['Lie flat on bench', 'Grip bar slightly wider than shoulders', 'Lower bar to mid-chest', 'Press up explosively'], equipment: 'Barbell, Bench', difficulty: 'intermediate', completed: false },
    { id: 'e2', name: 'Incline Dumbbell Press', muscleGroup: 'Chest', sets: 3, reps: 12, restSeconds: 60, videoId: 'incline_press', instructions: ['Set bench to 30-45 degrees', 'Hold dumbbells at shoulder level', 'Press up and squeeze at top', 'Lower slowly'], equipment: 'Dumbbells, Incline Bench', difficulty: 'intermediate', completed: false },
    { id: 'e3', name: 'Cable Flyes', muscleGroup: 'Chest', sets: 3, reps: 15, restSeconds: 45, videoId: 'cable_flyes', instructions: ['Stand between cable machine', 'Arms slightly bent', 'Bring hands together in front', 'Control the negative'], equipment: 'Cable Machine', difficulty: 'beginner', completed: false },
    { id: 'e4', name: 'Push-Ups', muscleGroup: 'Chest', sets: 3, reps: 20, restSeconds: 45, videoId: 'pushups', instructions: ['Hands shoulder-width apart', 'Keep body straight', 'Lower chest to floor', 'Push back up'], equipment: 'Bodyweight', difficulty: 'beginner', completed: false }
  ],
  'Back': [
    { id: 'e6', name: 'Deadlift', muscleGroup: 'Back', sets: 4, reps: 8, restSeconds: 120, videoId: 'deadlift', instructions: ['Stand with feet hip-width apart', 'Bend at hips and knees to grip bar', 'Keep back flat, chest up', 'Drive through heels to stand'], equipment: 'Barbell', difficulty: 'advanced', completed: false },
    { id: 'e7', name: 'Lat Pulldown', muscleGroup: 'Back', sets: 3, reps: 12, restSeconds: 60, videoId: 'lat_pulldown', instructions: ['Sit at machine, grip bar wide', 'Pull bar down to upper chest', 'Squeeze shoulder blades', 'Return slowly'], equipment: 'Cable Machine', difficulty: 'beginner', completed: false },
    { id: 'e8', name: 'Bent Over Row', muscleGroup: 'Back', sets: 3, reps: 10, restSeconds: 75, videoId: 'barbell_row', instructions: ['Hold barbell, bend knees slightly', 'Hinge forward at hips, back flat', 'Pull bar to lower chest', 'Lower under control'], equipment: 'Barbell', difficulty: 'intermediate', completed: false },
    { id: 'e9', name: 'Pull-Ups', muscleGroup: 'Back', sets: 3, reps: 8, restSeconds: 90, videoId: 'pullups', instructions: ['Hang from bar with wide grip', 'Pull body up until chin clears bar', 'Lower slowly to start'], equipment: 'Bodyweight', difficulty: 'advanced', completed: false }
  ],
  'Legs': [
    { id: 'e11', name: 'Barbell Back Squat', muscleGroup: 'Legs', sets: 4, reps: 8, restSeconds: 90, videoId: 'back_squat', instructions: ['Bar on upper traps, feet shoulder-width', 'Squat down until thighs are parallel to floor', 'Keep chest up, knees tracking toes', 'Drive back up to start'], equipment: 'Barbell, Squat Rack', difficulty: 'intermediate', completed: false },
    { id: 'e12', name: 'Romanian Deadlift', muscleGroup: 'Legs', sets: 3, reps: 10, restSeconds: 75, videoId: 'romanian_deadlift', instructions: ['Hold barbell at hips, knees slightly bent', 'Hinge at hips, pushing glutes back', 'Lower bar along shins until stretch is felt', 'Squeeze glutes to stand'], equipment: 'Barbell', difficulty: 'intermediate', completed: false },
    { id: 'e13', name: 'Leg Press', muscleGroup: 'Legs', sets: 3, reps: 12, restSeconds: 60, videoId: 'leg_press', instructions: ['Place feet on sled, release safety handles', 'Lower sled slowly towards chest', 'Press back up without locking knees'], equipment: 'Leg Press Machine', difficulty: 'beginner', completed: false },
    { id: 'e14', name: 'Dumbbell Walking Lunges', muscleGroup: 'Legs', sets: 3, reps: 12, restSeconds: 60, videoId: 'lunges', instructions: ['Hold dumbbells, step forward', 'Lower hips until back knee is near floor', 'Push off front foot to step forward', 'Alternate legs'], equipment: 'Dumbbells', difficulty: 'beginner', completed: false }
  ],
  'Shoulders': [
    { id: 'e16', name: 'Overhead Press', muscleGroup: 'Shoulders', sets: 4, reps: 8, restSeconds: 90, videoId: 'overhead_press', instructions: ['Clean bar to shoulders, feet hip-width', 'Press bar straight overhead', 'Lock out elbows at top, keep core tight', 'Lower bar back to shoulders'], equipment: 'Barbell', difficulty: 'intermediate', completed: false },
    { id: 'e17', name: 'Dumbbell Lateral Raise', muscleGroup: 'Shoulders', sets: 3, reps: 15, restSeconds: 45, videoId: 'lateral_raise', instructions: ['Hold dumbbells at sides, slight bend in elbows', 'Raise arms out to sides until parallel to floor', 'Lower slowly to start'], equipment: 'Dumbbells', difficulty: 'beginner', completed: false },
    { id: 'e18', name: 'Face Pulls', muscleGroup: 'Shoulders', sets: 3, reps: 15, restSeconds: 45, videoId: 'face_pulls', instructions: ['Grip rope attachment at face level', 'Pull handles towards ears, flare elbows', 'Squeeze rear delts and upper back', 'Return slowly'], equipment: 'Cable Machine', difficulty: 'beginner', completed: false }
  ],
  'Arms': [
    { id: 'e20', name: 'Dumbbell Bicep Curls', muscleGroup: 'Arms', sets: 3, reps: 12, restSeconds: 45, videoId: 'bicep_curls', instructions: ['Hold dumbbells, curl weights up', 'Keep elbows close to torso, rotate wrists', 'Squeeze bicep, lower slowly'], equipment: 'Dumbbells', difficulty: 'beginner', completed: false },
    { id: 'e21', name: 'Tricep Rope Pushdowns', muscleGroup: 'Arms', sets: 3, reps: 12, restSeconds: 45, videoId: 'tricep_pushdowns', instructions: ['Grip rope attachment, elbows at sides', 'Extend arms down, flare rope at bottom', 'Control weight back up'], equipment: 'Cable Machine', difficulty: 'beginner', completed: false },
    { id: 'e22', name: 'Hammer Curls', muscleGroup: 'Arms', sets: 3, reps: 12, restSeconds: 45, videoId: 'hammer_curls', instructions: ['Hold dumbbells with palms facing each other', 'Curl weights up without rotating wrists', 'Lower slowly to start'], equipment: 'Dumbbells', difficulty: 'beginner', completed: false }
  ],
  'Core': [
    { id: 'e24', name: 'Plank', muscleGroup: 'Core', sets: 3, reps: 60, restSeconds: 30, videoId: 'plank', instructions: ['Place forearms on floor, shoulders over elbows', 'Keep body in straight line from head to heels', 'Engage core and hold position'], equipment: 'Bodyweight', difficulty: 'beginner', completed: false },
    { id: 'e25', name: 'Hanging Leg Raise', muscleGroup: 'Core', sets: 3, reps: 12, restSeconds: 45, videoId: 'leg_raise', instructions: ['Hang from bar with straight arms', 'Raise legs until parallel to floor', 'Lower under control without swinging'], equipment: 'Pull-up Bar', difficulty: 'intermediate', completed: false },
    { id: 'e26', name: 'Russian Twist', muscleGroup: 'Core', sets: 3, reps: 20, restSeconds: 30, videoId: 'russian_twist', instructions: ['Sit, lean back slightly, lift feet off floor', 'Twist torso side to side, touch floor with hands', 'Move under control'], equipment: 'Bodyweight', difficulty: 'beginner', completed: false }
  ]
};

const MUSCLE_ROTATION = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'];

const PAIN_ALTERNATIVES: Record<string, string> = {
  'Lower Back': 'Core', 'Shoulder': 'Legs', 'Knee': 'Chest',
  'Wrist': 'Legs', 'Elbow': 'Core', 'Neck': 'Legs',
  'Ankle': 'Chest', 'Hip': 'Arms', 'Chest': 'Back'
};

@Injectable({
  providedIn: 'root'
})
export class WorkoutAgentService {
  private apiUrl = `${API_BASE_URL}/workout-agent`;
  
  private currentPlanSubject = new BehaviorSubject<DailyWorkoutPlan | null>(null);
  public currentPlan$ = this.currentPlanSubject.asObservable();

  private workoutLogsSubject = new BehaviorSubject<WorkoutLog[]>([]);
  public workoutLogs$ = this.workoutLogsSubject.asObservable();

  private waterLogSubject = new BehaviorSubject<WaterLog>({ date: '', glasses: 0, target: 12 });
  public waterLog$ = this.waterLogSubject.asObservable();

  constructor(
    private userProfile: UserProfileService,
    private http: HttpClient
  ) {
    this.loadFromStorage();
    this.fetchStateFromBackend();
  }

  private fetchStateFromBackend(): void {
    const today = new Date().toISOString().split('T')[0];

    this.http.get<DailyWorkoutPlan>(`${this.apiUrl}/plan?date=${today}`).subscribe({
      next: (plan) => {
        if (plan) {
          this.currentPlanSubject.next(plan);
          localStorage.setItem('fitai_current_plan', JSON.stringify(plan));
        }
      },
      error: () => {}
    });

    this.http.get<WorkoutLog[]>(`${this.apiUrl}/logs`).subscribe({
      next: (logs) => {
        this.workoutLogsSubject.next(logs);
        this.saveLogs();
      },
      error: () => {}
    });

    this.http.get<WaterLog>(`${this.apiUrl}/water?date=${today}`).subscribe({
      next: (water) => {
        this.waterLogSubject.next(water);
        localStorage.setItem('fitai_water_log', JSON.stringify(water));
      },
      error: () => {}
    });
  }

  private loadFromStorage(): void {
    const plan = localStorage.getItem('fitai_current_plan');
    if (plan) {
      const parsed = JSON.parse(plan);
      if (parsed.date === new Date().toISOString().split('T')[0]) {
        this.currentPlanSubject.next(parsed);
      }
    }

    const logs = localStorage.getItem('fitai_workout_logs');
    if (logs) this.workoutLogsSubject.next(JSON.parse(logs));

    const water = localStorage.getItem('fitai_water_log');
    if (water) {
      const parsed = JSON.parse(water);
      if (parsed.date === new Date().toISOString().split('T')[0]) {
        this.waterLogSubject.next(parsed);
      } else {
        this.resetWaterLog();
      }
    } else {
      this.resetWaterLog();
    }
  }

  private resetWaterLog(): void {
    const today = new Date().toISOString().split('T')[0];
    const log: WaterLog = { date: today, glasses: 0, target: 12 };
    this.waterLogSubject.next(log);
    localStorage.setItem('fitai_water_log', JSON.stringify(log));
  }

  private saveLogs(): void {
    localStorage.setItem('fitai_workout_logs', JSON.stringify(this.workoutLogsSubject.value));
  }

  generateDailyPlan(focusMuscle = 'Chest'): Observable<DailyWorkoutPlan> {
    return this.generateWorkoutPlanWithInputs(
      4,
      '45–60 minutes',
      ['Full Gym Access'],
      'Strength Training',
      ['Full Body'],
      focusMuscle
    );
  }

  generateWorkoutPlanWithInputs(
    daysPerWeek: number,
    durationRange: string,
    equipment: string[],
    preference: string,
    focusAreas: string[],
    focusMuscle = 'Chest'
  ): Observable<DailyWorkoutPlan> {
    const profile = this.userProfile.getProfile();
    const workoutPlanRequest = {
      age: profile.age,
      gender: profile.gender,
      height: profile.height,
      weight: profile.weight,
      sport: profile.sport || 'Fitness',
      fitnessGoals: profile.goals && profile.goals.length > 0 ? profile.goals : ['General Fitness'],
      injuries: profile.injuries ? profile.injuries.map(i => i.bodyPart) : [],
      bodyFatPercent: profile.bodyFatPercent || 18.0,
      fitnessLevel: profile.fitnessLevel || 50.0,
      trainingDaysPerWeek: daysPerWeek,
      workoutDuration: durationRange,
      availableEquipment: equipment && equipment.length > 0 ? equipment.join(', ') : 'Full Gym Access',
      trainingPreference: preference,
      focusAreas: focusAreas && focusAreas.length > 0 ? focusAreas : [focusMuscle]
    };

    return this.http.post<DailyWorkoutPlan>(`${API_BASE_URL}/v1/workout-plan`, workoutPlanRequest).pipe(
      tap((plan) => {
        if (plan) {
          this.currentPlanSubject.next(plan);
          localStorage.setItem('fitai_current_plan', JSON.stringify(plan));
        }
      })
    );
  }

  adjustForPain(bodyPart: string): Observable<DailyWorkoutPlan> {
    const alternativeMuscle = PAIN_ALTERNATIVES[bodyPart] || 'Core';
    return this.generateDailyPlan(alternativeMuscle);
  }

  completeExercise(exerciseId: string): void {
    const plan = this.currentPlanSubject.value;
    if (!plan) return;

    const updated = {
      ...plan,
      exercises: plan.exercises.map(e =>
        e.id === exerciseId ? { ...e, completed: true } : e
      )
    };

    const allDone = updated.exercises.every(e => e.completed);
    if (allDone) updated.completed = true;

    this.currentPlanSubject.next(updated);
    localStorage.setItem('fitai_current_plan', JSON.stringify(updated));

    this.http.put<DailyWorkoutPlan>(`${this.apiUrl}/plan`, updated).subscribe({
      error: () => {}
    });
  }

  logCompletedWorkout(rating: number, notes: string): void {
    const plan = this.currentPlanSubject.value;
    if (!plan) return;

    const log: WorkoutLog = {
      id: 'wl-' + Date.now(),
      date: plan.date,
      planId: plan.id,
      focusArea: plan.focusArea,
      exercisesCompleted: plan.exercises.filter(e => e.completed).length,
      totalExercises: plan.exercises.length,
      duration: Math.round(plan.totalDuration),
      caloriesBurned: plan.caloriesBurn,
      performanceRating: rating,
      notes
    };

    const logs = [...this.workoutLogsSubject.value, log];
    this.workoutLogsSubject.next(logs);
    this.saveLogs();

    this.http.post<WorkoutLog>(`${this.apiUrl}/logs`, log).subscribe({
      error: () => {}
    });
  }

  addWater(): void {
    const current = this.waterLogSubject.value;
    const updated = { ...current, glasses: current.glasses + 1 };
    this.waterLogSubject.next(updated);
    localStorage.setItem('fitai_water_log', JSON.stringify(updated));

    this.http.post<WaterLog>(`${this.apiUrl}/water`, updated).subscribe({
      error: () => {}
    });
  }

  removeWater(): void {
    const current = this.waterLogSubject.value;
    if (current.glasses > 0) {
      const updated = { ...current, glasses: current.glasses - 1 };
      this.waterLogSubject.next(updated);
      localStorage.setItem('fitai_water_log', JSON.stringify(updated));

      this.http.post<WaterLog>(`${this.apiUrl}/water`, updated).subscribe({
        error: () => {}
      });
    }
  }

  getPerformanceData(): { labels: string[]; strength: number[]; consistency: number[]; calories: number[] } {
    const logs = this.workoutLogsSubject.value;
    const weekLabels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];

    return {
      labels: weekLabels,
      strength: [65, 70, 72, 78],
      consistency: [80, 75, 90, 85],
      calories: [1800, 2100, 2300, 2200]
    };
  }

  getWeeklyConsistency(): number {
    const logs = this.workoutLogsSubject.value;
    const thisWeek = logs.filter(l => {
      const logDate = new Date(l.date);
      const now = new Date();
      const diff = (now.getTime() - logDate.getTime()) / (1000 * 60 * 60 * 24);
      return diff <= 7;
    });
    return Math.round((thisWeek.length / 6) * 100);
  }

  getAllExercises(): Exercise[] {
    const allExercises: Exercise[] = [];
    Object.values(EXERCISE_DATABASE).forEach(exercises => {
      allExercises.push(...exercises);
    });
    return allExercises;
  }

  getExercisesByMuscle(muscle: string): Exercise[] {
    return EXERCISE_DATABASE[muscle] || [];
  }

  getMuscleGroups(): string[] {
    return MUSCLE_ROTATION;
  }

  private getExercisesForMuscle(muscle: string, fitnessLevel: number): Exercise[] {
    const pool = EXERCISE_DATABASE[muscle] || EXERCISE_DATABASE['Core'];
    const count = fitnessLevel > 70 ? 5 : fitnessLevel > 40 ? 4 : 3;
    return pool.slice(0, count).map(e => ({
      ...e,
      id: e.id + '-' + Date.now()
    }));
  }

  private getMuscleIcon(muscle: string): string {
    const icons: Record<string, string> = {
      'Chest': 'expand', 'Back': 'airline_seat_flat', 'Legs': 'directions_walk',
      'Shoulders': 'accessibility_new', 'Arms': 'fitness_center', 'Core': 'self_improvement'
    };
    return icons[muscle] || 'fitness_center';
  }
}
