import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserProfileService, SPORTS_LIST, GOALS_LIST, Injury } from '../../services/user-profile.service';

@Component({
  selector: 'app-onboarding',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './onboarding.component.html',
  styleUrl: './onboarding.component.css'
})
export class OnboardingComponent {
  sports = SPORTS_LIST;
  goals = GOALS_LIST;
  bodyParts = ['Lower Back', 'Shoulder', 'Knee', 'Wrist', 'Elbow', 'Neck', 'Ankle', 'Hip', 'Chest'];

  currentStep = 1;
  totalSteps = 3;
  stepLabels = ['Sport', 'Biometrics', 'Goals'];

  selectedSport = '';
  selectedSportIcon = '';
  age = 25;
  gender: 'male' | 'female' | 'other' = 'male';
  height = 175;
  weight = 72;
  bodyFat = 18;
  selectedGoals: string[] = [];
  injuries: Injury[] = [];
  injuryPart = '';
  injurySeverity: 'mild' | 'moderate' | 'severe' = 'mild';



  constructor(private userProfile: UserProfileService, private router: Router) {}

  selectSport(sport: { name: string; icon: string }): void {
    this.selectedSport = sport.name;
    this.selectedSportIcon = sport.icon;
  }

  toggleGoal(goal: string): void {
    const idx = this.selectedGoals.indexOf(goal);
    if (idx >= 0) this.selectedGoals.splice(idx, 1);
    else this.selectedGoals.push(goal);
  }

  addInjury(): void {
    if (!this.injuryPart) return;
    this.injuries.push({
      id: 'inj-' + Date.now(),
      bodyPart: this.injuryPart,
      severity: this.injurySeverity,
      description: '',
      dateReported: new Date().toISOString(),
      isActive: true
    });
    this.injuryPart = '';
  }

  removeInjury(index: number): void {
    this.injuries.splice(index, 1);
  }

  nextStep(): void {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
    } else if (this.currentStep === this.totalSteps) {
      this.finishAndGo();
    }
  }

  prevStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  getGoalIcon(goal: string): string {
    const icons: Record<string, string> = {
      'Muscle Gain': 'fitness_center', 'Weight Loss': 'trending_down', 'Endurance': 'directions_run',
      'Flexibility': 'self_improvement', 'Sport Performance': 'emoji_events', 'Injury Recovery': 'healing',
      'General Fitness': 'favorite', 'Competition Prep': 'military_tech'
    };
    return icons[goal] || 'star';
  }

  private finishAndGo(): void {
    this.userProfile.completeOnboarding({
      sport: this.selectedSport,
      sportIcon: this.selectedSportIcon,
      age: this.age,
      gender: this.gender,
      height: this.height,
      weight: this.weight,
      bodyFatPercent: this.bodyFat,
      goals: this.selectedGoals,
      injuries: this.injuries
    });
    this.router.navigate(['/dashboard']);
  }
}
