import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UserProfileService, SPORTS_LIST } from '../../services/user-profile.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sport-selection',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sport-selection.component.html',
  styleUrl: './sport-selection.component.css'
})
export class SportSelectionComponent {
  sports = SPORTS_LIST;
  selectedSport = '';
  selectedSportIcon = '';
  userName = '';

  constructor(
    private userProfile: UserProfileService,
    private authService: AuthService,
    private router: Router
  ) {
    const user = this.authService.getCurrentUser();
    this.userName = user?.name || '';
    // Pre-select current sport if they have one
    const profile = this.userProfile.getProfile();
    if (profile.sport) {
      this.selectedSport = profile.sport;
      this.selectedSportIcon = profile.sportIcon;
    }
  }

  selectSport(sport: { name: string; icon: string }): void {
    this.selectedSport = sport.name;
    this.selectedSportIcon = sport.icon;
  }

  continue(): void {
    if (!this.selectedSport) return;

    // Save the selected sport
    this.userProfile.changeSport(this.selectedSport, this.selectedSportIcon);

    // If first time (not onboarded), go to full onboarding for biometrics
    if (!this.userProfile.isOnboarded()) {
      this.router.navigate(['/onboarding']);
    } else {
      this.router.navigate(['/dashboard']);
    }
  }
}
