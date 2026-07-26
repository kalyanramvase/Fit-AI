import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { UserProfileService, UserProfile } from '../../services/user-profile.service';
import { WorkoutAgentService, DailyWorkoutPlan, WaterLog } from '../../services/workout-agent.service';
import { DieticianAgentService, MealPlan } from '../../services/dietician-agent.service';
import { ProgressService } from '../../services/progress.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, BaseChartDirective],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  profile: UserProfile | null = null;
  todayPlan: DailyWorkoutPlan | null = null;
  mealPlan: MealPlan | null = null;
  waterLog: WaterLog = { date: '', glasses: 0, target: 12 };
  weeklyConsistency = 0;
  workoutProgress = 0;
  completedExercises = 0;
  waterPercent = 0;
  waterMl = 0;
  mealSummary: { type: string; name: string; cal: number }[] = [];

  todayStats: { label: string; value: string; icon: string; bgColor: string }[] = [];

  growthChartData: ChartConfiguration<'line'>['data'] = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [{
      data: [45, 52, 58, 63, 68, 74, 80],
      label: 'Performance Score',
      fill: true,
      tension: 0.4,
      borderColor: '#6366f1',
      backgroundColor: 'rgba(99, 102, 241, 0.15)',
      pointBackgroundColor: '#6366f1',
      pointBorderColor: '#fff',
      pointRadius: 4
    }]
  };
  chartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#6b7280' } },
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#6b7280' }, min: 0, max: 100 }
    }
  };

  constructor(
    private userProfileService: UserProfileService,
    private workoutAgent: WorkoutAgentService,
    private dieticianAgent: DieticianAgentService,
    private progressService: ProgressService
  ) {}

  ngOnInit(): void {
    this.userProfileService.profile$.subscribe(p => {
      this.profile = p;
      this.buildStats();
    });

    this.workoutAgent.currentPlan$.subscribe(plan => {
      this.todayPlan = plan;
      if (plan) {
        this.completedExercises = plan.exercises.filter(e => e.completed).length;
        this.workoutProgress = Math.round((this.completedExercises / plan.exercises.length) * 100);
      }
    });

    this.dieticianAgent.currentPlan$.subscribe(plan => {
      this.mealPlan = plan;
      if (plan) {
        this.mealSummary = [
          { type: 'Breakfast', name: plan.breakfast[0]?.name || '—', cal: plan.breakfast[0]?.calories || 0 },
          { type: 'Lunch', name: plan.lunch[0]?.name || '—', cal: plan.lunch[0]?.calories || 0 },
          { type: 'Dinner', name: plan.dinner[0]?.name || '—', cal: plan.dinner[0]?.calories || 0 }
        ];
      }
    });

    this.workoutAgent.waterLog$.subscribe(w => {
      this.waterLog = w;
      this.waterPercent = Math.min((w.glasses / w.target) * 100, 100);
      this.waterMl = w.glasses * 250;
    });

    this.weeklyConsistency = this.workoutAgent.getWeeklyConsistency() || 72;

    const growth = this.progressService.getPerformanceGrowth();
    this.growthChartData.labels = growth.labels;
    this.growthChartData.datasets[0].data = growth.performance;
  }

  addWater(): void { this.workoutAgent.addWater(); }
  removeWater(): void { this.workoutAgent.removeWater(); }

  private buildStats(): void {
    this.todayStats = [
      { label: 'Calories Target', value: (this.profile?.dailyCalorieTarget || 2200) + ' kcal', icon: 'local_fire_department', bgColor: 'rgba(236,72,153,0.2)' },
      { label: 'Fitness Level', value: (this.profile?.fitnessLevel || 0) + '/100', icon: 'speed', bgColor: 'rgba(99,102,241,0.2)' },
      { label: 'Active Goals', value: (this.profile?.goals?.length || 0) + ' goals', icon: 'emoji_events', bgColor: 'rgba(20,184,166,0.2)' },
      { label: 'Injuries', value: (this.profile?.injuries?.filter(i => i.isActive)?.length || 0) + ' active', icon: 'healing', bgColor: 'rgba(239,68,68,0.2)' }
    ];
  }
}
