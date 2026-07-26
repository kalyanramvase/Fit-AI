import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserProfileService, UserProfile } from '../../services/user-profile.service';
import { FitnessService } from '../../services/fitness.service';

interface HealthLog {
  date: string;
  sleepHours: number;
  waterIntake: number;
  activityLevel: string;
  trainingFrequency: string;
  stressLevel: string;
  energyLevel: string;
  healthScore: number;
}

@Component({
  selector: 'app-health-analysis',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './health-analysis.component.html',
  styleUrl: './health-analysis.component.css'
})
export class HealthAnalysisComponent implements OnInit {
  sleepHours = 7.5;
  waterIntake = 2.5;
  activityLevel = 'Moderately Active';
  trainingFrequency = '3–4 days per week';
  stressLevel = 'Moderate';
  energyLevel = 'Good';
  healthScore = 0;
  
  isSaving = false;
  showSuccess = false;
  showResult = false;
  
  history: HealthLog[] = [];
  scoreBars: { label: string; percent: number; value: string; color: string }[] = [];

  // Options lists
  activityLevels = ['Sedentary', 'Lightly Active', 'Moderately Active', 'Very Active', 'Extremely Active'];
  activityIcons = ['weekend', 'directions_walk', 'directions_run', 'sprint', 'whatshot'];

  trainingFrequencies = ['Never', '1–2 days per week', '3–4 days per week', '5–6 days per week', 'Daily'];
  trainingIcons = ['block', 'event', 'event_repeat', 'calendar_month', 'all_inclusive'];

  stressLevels = ['Low', 'Moderate', 'High', 'Very High'];
  stressEmoji = ['😌', '😐', '😰', '🤯'];

  energyLevels = ['Very Low', 'Low', 'Moderate', 'Good', 'Very Good'];

  // Result metrics
  profile: UserProfile | null = null;
  biometricMetrics = {
    bmi: '22.1',
    bmiCategory: 'Normal',
    bmr: '1,425',
    dailyCalorieNeeds: '2,200'
  };

  // AI-generated Insights
  insights = {
    sleep: '',
    hydration: '',
    activity: '',
    training: '',
    stress: '',
    energy: ''
  };

  strengths: string[] = [];
  recommendations: string[] = [];
  riskFactors: string[] = [];
  aiSummaryText = '';

  constructor(
    private userProfile: UserProfileService,
    private fitnessService: FitnessService
  ) {}

  ngOnInit(): void {
    this.profile = this.userProfile.getProfile();
    this.loadHistory();
    this.calculateScore();
    this.deriveBiometricMetrics();
    this.generateInsights();
  }

  toggleViewMode(): void {
    this.showResult = !this.showResult;
  }

  getSleepColor(): string {
    if (this.sleepHours >= 7 && this.sleepHours <= 9) return '#22c55e';
    if (this.sleepHours >= 6) return '#f59e0b';
    return '#ef4444';
  }

  getSleepLabel(): string {
    if (this.sleepHours >= 7 && this.sleepHours <= 9) return 'Optimal sleep range';
    if (this.sleepHours >= 6) return 'Slightly below optimal';
    if (this.sleepHours < 4) return 'Severely sleep deprived';
    return 'Below recommended';
  }

  getEnergyPercent(): number {
    const idx = this.energyLevels.indexOf(this.energyLevel);
    return ((idx + 1) / this.energyLevels.length) * 100;
  }

  getHealthScoreColor(score: number = this.healthScore): string {
    if (score >= 80) return '#14b8a6'; // teal
    if (score >= 60) return '#6366f1'; // indigo
    if (score >= 40) return '#fbbf24'; // amber
    return '#ef4444'; // red
  }

  getHealthScoreStatus(score: number = this.healthScore): string {
    if (score >= 80) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 50) return 'Fair';
    return 'Action Needed';
  }

  calculateScore(): void {
    let score = 0;

    // Sleep (max 25)
    if (this.sleepHours >= 7 && this.sleepHours <= 9) score += 25;
    else if (this.sleepHours >= 6) score += 18;
    else if (this.sleepHours >= 5) score += 10;
    else score += 5;

    // Water (max 20)
    score += Math.min(Math.round((this.waterIntake / 3.5) * 20), 20);

    // Activity (max 20)
    const actIdx = this.activityLevels.indexOf(this.activityLevel);
    score += Math.round(((actIdx + 1) / this.activityLevels.length) * 20);

    // Training (max 15)
    const trainIdx = this.trainingFrequencies.indexOf(this.trainingFrequency);
    score += Math.round(((trainIdx + 1) / this.trainingFrequencies.length) * 15);

    // Stress (max 10 — lower stress = higher score)
    const stressIdx = this.stressLevels.indexOf(this.stressLevel);
    score += Math.round(((this.stressLevels.length - stressIdx) / this.stressLevels.length) * 10);

    // Energy (max 10)
    const energyIdx = this.energyLevels.indexOf(this.energyLevel);
    score += Math.round(((energyIdx + 1) / this.energyLevels.length) * 10);

    this.healthScore = Math.min(score, 100);

    this.scoreBars = [
      { label: 'Sleep', percent: Math.min((this.sleepHours / 9) * 100, 100), value: this.sleepHours + 'h', color: '#a78bfa' },
      { label: 'Hydration', percent: Math.min((this.waterIntake / 4) * 100, 100), value: this.waterIntake + 'L', color: '#60a5fa' },
      { label: 'Activity', percent: ((actIdx + 1) / this.activityLevels.length) * 100, value: this.activityLevel, color: 'var(--accent-color)' },
      { label: 'Stress', percent: ((this.stressLevels.length - stressIdx) / this.stressLevels.length) * 100, value: this.stressLevel, color: '#f87171' },
      { label: 'Energy', percent: ((energyIdx + 1) / this.energyLevels.length) * 100, value: this.energyLevel, color: '#fbbf24' }
    ];
  }

  deriveBiometricMetrics(): void {
    if (!this.profile) return;
    const hM = this.profile.height / 100;
    const bmiVal = this.profile.weight / (hM * hM);
    this.biometricMetrics.bmi = bmiVal.toFixed(1);

    // BMI Category
    if (bmiVal < 18.5) this.biometricMetrics.bmiCategory = 'Underweight';
    else if (bmiVal < 25) this.biometricMetrics.bmiCategory = 'Normal';
    else if (bmiVal < 30) this.biometricMetrics.bmiCategory = 'Overweight';
    else this.biometricMetrics.bmiCategory = 'Obese';

    let bmrVal = 0;
    if (this.profile.gender === 'female') {
      bmrVal = 10 * this.profile.weight + 6.25 * this.profile.height - 5 * this.profile.age - 161;
    } else {
      bmrVal = 10 * this.profile.weight + 6.25 * this.profile.height - 5 * this.profile.age + 5;
    }
    this.biometricMetrics.bmr = Math.round(bmrVal).toLocaleString();

    // Calorie Needs based on Activity Selection
    let factor = 1.2;
    if (this.activityLevel === 'Lightly Active') factor = 1.375;
    else if (this.activityLevel === 'Moderately Active') factor = 1.55;
    else if (this.activityLevel === 'Very Active') factor = 1.725;
    else if (this.activityLevel === 'Extremely Active') factor = 1.9;

    const dailyNeeds = bmrVal * factor;
    this.biometricMetrics.dailyCalorieNeeds = Math.round(dailyNeeds).toLocaleString();
  }

  getBmiCategoryColor(): string {
    const cat = this.biometricMetrics.bmiCategory;
    if (cat === 'Normal') return '#14b8a6'; // teal
    if (cat === 'Underweight' || cat === 'Overweight') return '#fbbf24'; // amber
    return '#ef4444'; // red
  }

  generateInsights(): void {
    // 1. Sleep Insights
    if (this.sleepHours >= 7 && this.sleepHours <= 9) {
      this.insights.sleep = `Your sleep duration of ${this.sleepHours} hours is within the optimal range. This facilitates full muscle fiber repair, cognitive consolidation, and healthy hormone levels.`;
    } else if (this.sleepHours >= 6) {
      this.insights.sleep = `At ${this.sleepHours} hours, you are slightly below the recommended sleep window. Consider shifting bedtime 30 minutes earlier to improve recovery.`;
    } else {
      this.insights.sleep = `Sleeping only ${this.sleepHours} hours restricts deep sleep and REM cycles. This increases cortisol levels, slows down muscle repair, and degrades athletic coordination.`;
    }

    // 2. Hydration Insights
    if (this.waterIntake >= 3) {
      this.insights.hydration = `Excellent hydration of ${this.waterIntake}L. Keeping cells fully saturated prevents cramping, ensures good joint lubrication, and aids digestive nutrient absorption.`;
    } else if (this.waterIntake >= 2) {
      this.insights.hydration = `Moderate water intake (${this.waterIntake}L). Good for general activity, but aim to add another 0.5L on active training days.`;
    } else {
      this.insights.hydration = `Hydration of ${this.waterIntake}L is low. Dehydration by just 2% reduces strength output, causes premature fatigue, and affects concentration.`;
    }

    // 3. Activity Insights
    if (this.activityLevel === 'Sedentary') {
      this.insights.activity = 'High amount of sitting detected. Incorporate non-exercise physical activity (NEAT) such as brief walks every 90 minutes.';
    } else if (this.activityLevel === 'Lightly Active' || this.activityLevel === 'Moderately Active') {
      this.insights.activity = 'Healthy baseline activity. You are staying reasonably active outside training sessions, supporting cardiovascular health and metabolic rate.';
    } else {
      this.insights.activity = 'Excellent daily movement profile. Your high activity levels optimize metabolic efficiency and calorie burn rate.';
    }

    // 4. Training Insights
    if (this.trainingFrequency === 'Never') {
      this.insights.training = 'Zero resistance or athletic sessions logged. Consider adding 2 weekly light resistance sessions to build a foundational strength layer.';
    } else if (this.trainingFrequency === 'Daily') {
      this.insights.training = 'Daily intensive training. Warning: consecutive sessions without rest days can deplete nervous system capacity and lead to fatigue.';
    } else {
      this.insights.training = `Consistent frequency of ${this.trainingFrequency}. This allows structured progressive overload while ensuring sufficient biological recovery.`;
    }

    // 5. Stress Insights
    if (this.stressLevel === 'Low') {
      this.insights.stress = 'Superb stress management. Low autonomic nervous system arousal maximizes energy stores and accelerates cellular repair.';
    } else if (this.stressLevel === 'Moderate') {
      this.insights.stress = 'Autonomic stress load is balanced, but monitor for sleep and fatigue levels after highly demanding workout sessions.';
    } else {
      this.insights.stress = 'High stress levels detected. Elevated cortisol actively counters muscle protein synthesis and promotes fat storage. Focus on relaxation techniques.';
    }

    // 6. Energy Insights
    if (this.energyLevel === 'Good' || this.energyLevel === 'Very Good') {
      this.insights.energy = `Autonomic energy reserve is positive (${this.energyLevel}). You are well-positioned for challenging workouts and high-demand training.`;
    } else {
      this.insights.energy = `Autonomic energy levels are depressed (${this.energyLevel}). Scale back training load intensity to prevent nervous burnout and injury.`;
    }

    // Deriving Strengths, Recs, Risks
    this.strengths = [];
    if (this.biometricMetrics.bmiCategory === 'Normal') this.strengths.push('Healthy body composition');
    if (this.healthScore >= 75) this.strengths.push('Good fitness level');
    if (this.activityLevel !== 'Sedentary') this.strengths.push('Regular physical activity');
    if (this.sleepHours >= 7) this.strengths.push('Sufficient sleep recovery');

    this.recommendations = [];
    if (this.trainingFrequency !== 'Daily' && this.trainingFrequency !== 'Never') this.recommendations.push('Maintain consistent training');
    if (this.sleepHours < 7.5) this.recommendations.push('Get adequate sleep (7.5-9h)');
    if (this.waterIntake < 3) this.recommendations.push('Stay properly hydrated (3L+)');
    this.recommendations.push('Include sufficient recovery and rest');

    this.riskFactors = [];
    if (this.stressLevel === 'High' || this.stressLevel === 'Very High') this.riskFactors.push('Monitor stress levels');
    if (this.trainingFrequency === 'Daily' || this.energyLevel === 'Very Low') this.riskFactors.push('Avoid overtraining');
    if (this.sleepHours < 5) this.riskFactors.push('Autonomic sleep debt risk');

    this.aiSummaryText = `Based on your biometrics (${this.profile?.sport || 'All'} focus) and daily metrics, your current health status is ${this.getHealthScoreStatus()}. Your BMR is ${this.biometricMetrics.bmr} kcal/day with total needs at ${this.biometricMetrics.dailyCalorieNeeds} kcal. ${
      this.sleepHours >= 7 ? 'Your sleep recovery is robust,' : 'Your sleep is currently restricted,'
    } and stress is ${this.stressLevel}. Adjusting diet to hit ${this.biometricMetrics.dailyCalorieNeeds} calories will support current training without overtaxing reserves.`;
  }

  saveAnalysis(): void {
    this.isSaving = true;

    const profile = this.userProfile.getProfile();
    const requestPayload = {
      age: profile.age,
      gender: profile.gender,
      height: profile.height,
      weight: profile.weight,
      sport: profile.sport || 'Fitness',
      fitnessGoals: profile.goals && profile.goals.length > 0 ? profile.goals : ['General Fitness'],
      injuries: profile.injuries ? profile.injuries.map(i => i.bodyPart) : [],
      bodyFatPercent: profile.bodyFatPercent || 18.0,
      fitnessLevel: profile.fitnessLevel || 50.0,
      sleepHours: this.sleepHours,
      waterIntake: this.waterIntake,
      activityLevel: this.activityLevel,
      trainingFrequency: this.trainingFrequency,
      stressLevel: this.stressLevel,
      energyLevel: this.energyLevel
    };

    this.fitnessService.analyzeHealth(requestPayload).subscribe({
      next: (res) => {
        this.healthScore = res.healthScore;
        this.biometricMetrics.bmi = res.bmi ? res.bmi.toFixed(1) : this.biometricMetrics.bmi;
        this.biometricMetrics.bmiCategory = res.bmiCategory || this.biometricMetrics.bmiCategory;
        this.biometricMetrics.bmr = res.bmr ? res.bmr.toLocaleString() : this.biometricMetrics.bmr;
        this.biometricMetrics.dailyCalorieNeeds = res.dailyCalorieNeeds ? res.dailyCalorieNeeds.toLocaleString() : this.biometricMetrics.dailyCalorieNeeds;

        // Map insights
        this.insights.sleep = res.recoveryAnalysis || 'Optimal recovery recommendations.';
        this.insights.hydration = res.hydrationStatus || 'Maintain proper hydration.';
        this.insights.activity = res.fitnessSummary || 'Keep up active daily routines.';
        this.insights.training = res.healthSummary || 'Follow structured progressive training.';
        this.insights.stress = res.injuryConsiderations || 'Monitor stress levels and adjust load.';
        this.insights.energy = res.recoveryAnalysis || 'Review energy level warnings.';

        this.strengths = res.strengths && res.strengths.length > 0 ? res.strengths : ['Healthy biometric metrics'];
        this.recommendations = res.recommendations && res.recommendations.length > 0 ? res.recommendations : ['Maintain consistent schedule'];
        this.riskFactors = res.riskFactors && res.riskFactors.length > 0 ? res.riskFactors : ['Monitor training intensity'];
        this.aiSummaryText = res.summary || res.healthSummary || 'Autonomic analysis completed successfully.';

        // Populate score bars
        const actIdx = this.activityLevels.indexOf(this.activityLevel);
        const stressIdx = this.stressLevels.indexOf(this.stressLevel);
        const energyIdx = this.energyLevels.indexOf(this.energyLevel);
        this.scoreBars = [
          { label: 'Sleep', percent: Math.min((this.sleepHours / 9) * 100, 100), value: this.sleepHours + 'h', color: '#a78bfa' },
          { label: 'Hydration', percent: Math.min((this.waterIntake / 4) * 100, 100), value: this.waterIntake + 'L', color: '#60a5fa' },
          { label: 'Activity', percent: ((actIdx + 1) / this.activityLevels.length) * 100, value: this.activityLevel, color: 'var(--accent-color)' },
          { label: 'Stress', percent: ((this.stressLevels.length - stressIdx) / this.stressLevels.length) * 100, value: this.stressLevel, color: '#f87171' },
          { label: 'Energy', percent: ((energyIdx + 1) / this.energyLevels.length) * 100, value: this.energyLevel, color: '#fbbf24' }
        ];

        // Save log to history
        const log: HealthLog = {
          date: new Date().toISOString().split('T')[0],
          sleepHours: this.sleepHours,
          waterIntake: this.waterIntake,
          activityLevel: this.activityLevel,
          trainingFrequency: this.trainingFrequency,
          stressLevel: this.stressLevel,
          energyLevel: this.energyLevel,
          healthScore: this.healthScore
        };

        const logs: HealthLog[] = JSON.parse(localStorage.getItem('healthLogs') || '[]');
        const idx = logs.findIndex(l => l.date === log.date);
        if (idx >= 0) logs[idx] = log; else logs.push(log);
        localStorage.setItem('healthLogs', JSON.stringify(logs));

        this.isSaving = false;
        this.showSuccess = true;
        this.showResult = true; // Switch view to result automatically
        this.loadHistory();

        setTimeout(() => this.showSuccess = false, 4000);
      },
      error: () => {
        this.isSaving = false;
        // Fallback calculations
        this.calculateScore();
        this.deriveBiometricMetrics();
        this.generateInsights();
        this.showResult = true;
        this.loadHistory();
      }
    });
  }

  loadLogToView(log: HealthLog): void {
    this.sleepHours = log.sleepHours;
    this.waterIntake = log.waterIntake;
    this.activityLevel = log.activityLevel;
    this.trainingFrequency = log.trainingFrequency;
    this.stressLevel = log.stressLevel;
    this.energyLevel = log.energyLevel;
    this.healthScore = log.healthScore;
    this.deriveBiometricMetrics();
    this.generateInsights();
    this.showResult = true;
  }

  private loadHistory(): void {
    const logs: HealthLog[] = JSON.parse(localStorage.getItem('healthLogs') || '[]');
    this.history = logs.slice(-7).reverse();
  }
}
