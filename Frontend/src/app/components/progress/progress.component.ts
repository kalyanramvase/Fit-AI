import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { ProgressService, TrainingHeatmap } from '../../services/progress.service';
import { UserProfileService } from '../../services/user-profile.service';

@Component({
  selector: 'app-progress',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './progress.component.html',
  styleUrl: './progress.component.css'
})
export class ProgressComponent implements OnInit {
  fitnessLevel = 0;
  heatmap: TrainingHeatmap[] = [];
  scoreBreakdown: { label: string; value: number; color: string }[] = [];

  strengthData: ChartConfiguration<'line'>['data'] = { labels: [], datasets: [] };
  bodyCompData: ChartConfiguration<'line'>['data'] = { labels: [], datasets: [] };
  consistencyData: ChartConfiguration<'bar'>['data'] = { labels: [], datasets: [] };
  nutritionData: ChartConfiguration<'line'>['data'] = { labels: [], datasets: [] };
  radarData: ChartConfiguration<'radar'>['data'] = { labels: [], datasets: [] };

  lineOpts: ChartConfiguration<'line'>['options'] = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#9ca3af' } } },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#6b7280' } },
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#6b7280' } }
    }
  };
  barOpts: ChartConfiguration<'bar'>['options'] = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#9ca3af' } } },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#6b7280' } },
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#6b7280' } }
    }
  };
  radarOpts: ChartConfiguration<'radar'>['options'] = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { r: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { display: false }, pointLabels: { color: '#9ca3af' } } }
  };

  constructor(private progressService: ProgressService, private userProfile: UserProfileService) {}

  ngOnInit(): void {
    this.fitnessLevel = this.progressService.getOverallFitnessLevel();
    this.heatmap = this.progressService.getTrainingHeatmap();

    const radar = this.progressService.getRadarData();
    this.scoreBreakdown = radar.labels.map((l, i) => ({
      label: l,
      value: radar.values[i],
      color: ['#6366f1', '#ec4899', '#14b8a6', '#3b82f6', '#a78bfa', '#f59e0b'][i]
    }));

    const str = this.progressService.getStrengthMetrics();
    this.strengthData = {
      labels: str.labels,
      datasets: [
        { data: str.benchPress, label: 'Bench Press (kg)', borderColor: '#6366f1', tension: 0.4, fill: false },
        { data: str.squat, label: 'Squat (kg)', borderColor: '#14b8a6', tension: 0.4, fill: false },
        { data: str.deadlift, label: 'Deadlift (kg)', borderColor: '#ec4899', tension: 0.4, fill: false }
      ]
    };

    const body = this.progressService.getBodyComposition();
    this.bodyCompData = {
      labels: body.labels,
      datasets: [
        { data: body.weight, label: 'Weight (kg)', borderColor: '#3b82f6', tension: 0.4, fill: false },
        { data: body.bodyFat, label: 'Body Fat %', borderColor: '#ec4899', tension: 0.4, fill: false },
        { data: body.muscleMass, label: 'Muscle Mass (kg)', borderColor: '#14b8a6', tension: 0.4, fill: false }
      ]
    };

    const cons = this.progressService.getConsistencyData();
    this.consistencyData = {
      labels: cons.labels,
      datasets: [
        { data: cons.workoutDays, label: 'Workout Days', backgroundColor: 'rgba(99,102,241,0.5)' },
        { data: cons.targetDays, label: 'Target Days', backgroundColor: 'rgba(255,255,255,0.1)' }
      ]
    };

    const nutr = this.progressService.getNutritionAdherence();
    this.nutritionData = {
      labels: nutr.labels,
      datasets: [{ data: nutr.adherence, label: 'Adherence %', borderColor: '#14b8a6', backgroundColor: 'rgba(20,184,166,0.15)', fill: true, tension: 0.4 }]
    };

    this.radarData = {
      labels: radar.labels,
      datasets: [{ data: radar.values, label: 'Fitness', backgroundColor: 'rgba(99,102,241,0.2)', borderColor: '#6366f1', pointBackgroundColor: '#6366f1' }]
    };
  }
}
