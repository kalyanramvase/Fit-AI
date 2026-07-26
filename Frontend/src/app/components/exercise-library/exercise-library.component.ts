import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WorkoutAgentService, Exercise } from '../../services/workout-agent.service';

@Component({
  selector: 'app-exercise-library',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './exercise-library.component.html',
  styleUrl: './exercise-library.component.css'
})
export class ExerciseLibraryComponent implements OnInit {
  allExercises: Exercise[] = [];
  filtered: Exercise[] = [];
  muscleGroups: string[] = [];
  difficulties = ['beginner', 'intermediate', 'advanced'];
  searchQuery = '';
  selectedMuscle = 'All';
  selectedDifficulty = '';
  expandedId: string | null = null;

  constructor(private workoutAgent: WorkoutAgentService) {}

  ngOnInit(): void {
    this.allExercises = this.workoutAgent.getAllExercises();
    this.muscleGroups = this.workoutAgent.getMuscleGroups();
    this.filtered = [...this.allExercises];
  }

  filterExercises(): void {
    this.filtered = this.allExercises.filter(e => {
      const matchSearch = !this.searchQuery || e.name.toLowerCase().includes(this.searchQuery.toLowerCase()) || e.muscleGroup.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchMuscle = this.selectedMuscle === 'All' || e.muscleGroup === this.selectedMuscle;
      const matchDiff = !this.selectedDifficulty || e.difficulty === this.selectedDifficulty;
      return matchSearch && matchMuscle && matchDiff;
    });
  }

  filterByMuscle(muscle: string): void {
    this.selectedMuscle = muscle;
    this.filterExercises();
  }

  filterByDifficulty(diff: string): void {
    this.selectedDifficulty = this.selectedDifficulty === diff ? '' : diff;
    this.filterExercises();
  }

  toggleExpand(id: string): void {
    this.expandedId = this.expandedId === id ? null : id;
  }
}
