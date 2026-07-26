export interface WorkoutModule {
  id: string;
  name: string;
  sets: number;
  reps: number;
  videoUrl?: string;
}

export interface WorkoutProgram {
  id: string;
  title: string;
  difficulty: string;
  duration: string;
  modules: WorkoutModule[];
}
