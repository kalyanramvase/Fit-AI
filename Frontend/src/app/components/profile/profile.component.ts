import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserProfileService, UserProfile, SPORTS_LIST, Injury } from '../../services/user-profile.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  profile!: UserProfile;
  sports = SPORTS_LIST;
  saved = false;

  constructor(private userProfileService: UserProfileService) {}
  ngOnInit(): void { this.profile = { ...this.userProfileService.getProfile() }; }

  saveProfile(): void {
    this.userProfileService.saveProfile(this.profile);
    this.saved = true;
    setTimeout(() => this.saved = false, 3000);
  }

  resolveInjury(id: string): void {
    this.userProfileService.resolveInjury(id);
    this.profile = { ...this.userProfileService.getProfile() };
  }
}
