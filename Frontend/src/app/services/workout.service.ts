import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, catchError } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { WorkoutProgram } from '../models/workout.model';
import { API_BASE_URL } from '../config/api.config';

@Injectable({ providedIn: 'root' })
export class WorkoutService {
  private apiUrl = `${API_BASE_URL}/workouts`;

  constructor(private http: HttpClient) {}

  getPrograms(): Observable<WorkoutProgram[]> {
    return this.http.get<WorkoutProgram[]>(this.apiUrl).pipe(
      catchError(() => of([
        {
          id: '1',
          title: 'Full Body HIIT',
          difficulty: 'Intermediate',
          duration: '45 min',
          modules: [
            { id: 'm1', name: 'Burpees', sets: 3, reps: 15, videoUrl: 'https://fitai-video-assets.s3.us-east-1.amazonaws.com/videos/burpees_instruction.mp4' },
            { id: 'm2', name: 'Mountain Climbers', sets: 3, reps: 30, videoUrl: 'https://fitai-video-assets.s3.us-east-1.amazonaws.com/videos/mountain_climbers_instruction.mp4' }
          ]
        },
        {
          id: '2',
          title: 'Core Strength',
          difficulty: 'Beginner',
          duration: '20 min',
          modules: [
            { id: 'm3', name: 'Crunches', sets: 3, reps: 20 },
            { id: 'm4', name: 'Plank', sets: 3, reps: 60 }
          ]
        }
      ]).pipe(delay(500)))
    );
  }
}
