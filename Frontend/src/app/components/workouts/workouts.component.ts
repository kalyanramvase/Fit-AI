import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WorkoutAgentService, DailyWorkoutPlan, Exercise, WeeklyScheduleDay } from '../../services/workout-agent.service';
import { UserProfileService, UserProfile } from '../../services/user-profile.service';

@Component({
  selector: 'app-workouts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './workouts.component.html',
  styleUrl: './workouts.component.css'
})
export class WorkoutsComponent implements OnInit {
  tabs = [
    { id: 'plan', label: "Today's Plan", icon: 'today' },
    { id: 'muscle', label: 'Muscle Focus', icon: 'accessibility_new' },
    { id: 'pain', label: 'Pain Adjustment', icon: 'healing' },
    { id: 'history', label: 'Completed', icon: 'history' }
  ];
  activeTab = 'plan';
  currentPlan: DailyWorkoutPlan | null = null;
  
  isLoading = false;
  isGenerating = false;
  showResult = false;
  showSuccess = false;

  profile: UserProfile | null = null;
  expandedExercise: string | null = null;
  selectedPain = '';
  painAdjusted = false;
  bodyParts = ['Lower Back', 'Shoulder', 'Knee', 'Wrist', 'Elbow', 'Neck', 'Ankle', 'Hip', 'Chest'];
  muscleGroups: string[] = [];
  workoutHistory: any[] = [];

  // Form Inputs
  trainingDaysPerWeek = 4;
  workoutDuration = '45–60 minutes';
  trainingPreference = 'Strength Training';

  availableEquipment = ['No Equipment', 'Home Equipment', 'Dumbbells', 'Resistance Bands', 'Full Gym Access', 'Sports-Specific Equipment'];
  selectedEquipment: string[] = ['Full Gym Access'];

  availableFocusAreas = ['Full Body', 'Upper Body', 'Lower Body', 'Core', 'Strength', 'Endurance', 'Flexibility', 'Speed', 'Agility', 'Balance'];
  selectedFocusAreas: string[] = ['Full Body'];

  // Completed log form
  feedbackRating = 5;
  feedbackNotes = '';

  constructor(private workoutAgent: WorkoutAgentService, private userProfile: UserProfileService) {}

  ngOnInit(): void {
    this.profile = this.userProfile.getProfile();
    this.muscleGroups = this.workoutAgent.getMuscleGroups();
    
    this.workoutAgent.currentPlan$.subscribe(p => {
      this.currentPlan = p;
      if (p) {
        this.showResult = true; // Auto-transition to plan result view if plan exists
      }
    });
    this.workoutAgent.workoutLogs$.subscribe(l => this.workoutHistory = l.slice().reverse());
  }

  toggleViewMode(): void {
    this.showResult = !this.showResult;
  }

  toggleEquipment(equip: string): void {
    const idx = this.selectedEquipment.indexOf(equip);
    if (idx >= 0) {
      this.selectedEquipment.splice(idx, 1);
    } else {
      this.selectedEquipment.push(equip);
    }
  }

  isEquipmentSelected(equip: string): boolean {
    return this.selectedEquipment.includes(equip);
  }

  toggleFocusArea(focus: string): void {
    const idx = this.selectedFocusAreas.indexOf(focus);
    if (idx >= 0) {
      this.selectedFocusAreas.splice(idx, 1);
    } else {
      this.selectedFocusAreas.push(focus);
    }
  }

  isFocusAreaSelected(focus: string): boolean {
    return this.selectedFocusAreas.includes(focus);
  }

  generatePlan(muscle = 'Chest'): void {
    this.isLoading = true;
    this.isGenerating = true;
    
    this.workoutAgent.generateWorkoutPlanWithInputs(
      this.trainingDaysPerWeek,
      this.workoutDuration,
      this.selectedEquipment,
      this.trainingPreference,
      this.selectedFocusAreas,
      muscle
    ).subscribe((plan) => {
      this.isLoading = false;
      this.isGenerating = false;
      this.showSuccess = true;
      this.showResult = true;
      this.activeTab = 'plan';
      setTimeout(() => this.showSuccess = false, 4000);
    });
  }

  generateForMuscle(muscle: string): void {
    this.generatePlan(muscle);
  }

  completeExercise(id: string): void {
    this.workoutAgent.completeExercise(id);
  }

  toggleInstructions(id: string): void {
    this.expandedExercise = this.expandedExercise === id ? null : id;
  }

  adjustForPain(): void {
    if (!this.selectedPain) return;
    this.isGenerating = true;
    this.painAdjusted = false;
    this.workoutAgent.adjustForPain(this.selectedPain).subscribe(() => {
      this.isGenerating = false;
      this.painAdjusted = true;
      this.activeTab = 'plan';
      this.showResult = true;
    });
  }

  submitWorkoutFeedback(): void {
    this.workoutAgent.logCompletedWorkout(this.feedbackRating, this.feedbackNotes);
    this.feedbackNotes = '';
    this.feedbackRating = 5;
    alert('Workout logged successfully in your Activity Log!');
  }

  getPartIcon(part: string): string {
    const icons: Record<string, string> = {
      'Lower Back': 'airline_seat_flat', 'Shoulder': 'accessibility_new', 'Knee': 'directions_walk',
      'Wrist': 'front_hand', 'Elbow': 'fitness_center', 'Neck': 'face', 'Ankle': 'do_not_step',
      'Hip': 'accessibility', 'Chest': 'expand'
    };
    return icons[part] || 'healing';
  }

  getMuscleIcon(group: string): string {
    const icons: Record<string, string> = {
      'Chest': 'expand', 'Back': 'airline_seat_flat', 'Legs': 'directions_walk',
      'Shoulders': 'accessibility_new', 'Arms': 'fitness_center', 'Core': 'self_improvement'
    };
    return icons[group] || 'fitness_center';
  }

  getExerciseCount(group: string): number {
    return this.workoutAgent.getExercisesByMuscle(group).length;
  }
}
