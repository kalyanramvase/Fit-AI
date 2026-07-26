import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi, HTTP_INTERCEPTORS } from '@angular/common/http';
import { provideCharts, withDefaultRegisterables } from 'ng2-charts';

import { LoginComponent } from './components/login/login.component';
import { LayoutComponent } from './layout/layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { MealsComponent } from './components/meals/meals.component';
import { WorkoutsComponent } from './components/workouts/workouts.component';
import { OnboardingComponent } from './components/onboarding/onboarding.component';
import { ProgressComponent } from './components/progress/progress.component';
import { ExerciseLibraryComponent } from './components/exercise-library/exercise-library.component';
import { ActivityLogComponent } from './components/activity-log/activity-log.component';
import { AiCoachComponent } from './components/ai-coach/ai-coach.component';
import { ProfileComponent } from './components/profile/profile.component';
import { SettingsComponent } from './components/settings/settings.component';
import { SportSelectionComponent } from './components/sport-selection/sport-selection.component';
import { HealthAnalysisComponent } from './components/health-analysis/health-analysis.component';
import { AuthGuard } from './guards/auth.guard';
import { AuthInterceptor } from './interceptors/auth.interceptor';

import { LandingComponent } from './components/landing/landing.component';

const routes = [
  { path: '', component: LandingComponent, pathMatch: 'full' as const },
  { path: 'login', component: LoginComponent },
  { path: 'onboarding', component: OnboardingComponent },
  { path: 'select-sport', component: SportSelectionComponent },
  { 
    path: '', 
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' as const },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'workouts', component: WorkoutsComponent },
      { path: 'meals', component: MealsComponent },
      { path: 'progress', component: ProgressComponent },
      { path: 'exercises', component: ExerciseLibraryComponent },
      { path: 'activity', component: ActivityLogComponent },
      { path: 'ai-coach', component: AiCoachComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'settings', component: SettingsComponent },
      { path: 'health-analysis', component: HealthAnalysisComponent },
    ]
  },
  { path: '**', redirectTo: '' }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptorsFromDi()),
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    provideCharts(withDefaultRegisterables())
  ]
};
