import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserProfileService } from '../services/user-profile.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private userProfileService = inject(UserProfileService);

  user$ = this.authService.currentUser$;
  profile$ = this.userProfileService.profile$;

  sidebarCollapsed = signal(true);

  navItems = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Workouts', icon: 'fitness_center', route: '/workouts' },
    { label: 'Meal Planner', icon: 'restaurant', route: '/meals' },
    { label: 'Progress', icon: 'trending_up', route: '/progress' },
    { label: 'Exercise Library', icon: 'video_library', route: '/exercises' },
    { label: 'Activity Log', icon: 'calendar_today', route: '/activity' },
    { label: 'AI Coach', icon: 'smart_toy', route: '/ai-coach' },
    { label: 'Health Analysis', icon: 'monitor_heart', route: '/health-analysis' },
    { label: 'Profile', icon: 'person', route: '/profile' },
    { label: 'Settings', icon: 'settings', route: '/settings' }
  ];

  toggleSidebar(): void {
    this.sidebarCollapsed.update(v => !v);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
