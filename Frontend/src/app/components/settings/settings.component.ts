import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserProfileService } from '../../services/user-profile.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent {
  units = 'metric';
  dataSharing = true;
  selectedAccent = 'Purple';

  notifications = [
    { label: 'Workout Reminders', desc: 'Daily reminder to complete your workout', enabled: true },
    { label: 'Meal Reminders', desc: 'Get notified when it\'s time to eat', enabled: true },
    { label: 'Water Reminders', desc: 'Hourly hydration reminders', enabled: false },
    { label: 'Progress Reports', desc: 'Weekly performance summary', enabled: true }
  ];

  accentColors = [
    { name: 'Purple', color: '#6366f1' },
    { name: 'Teal', color: '#14b8a6' },
    { name: 'Pink', color: '#ec4899' },
    { name: 'Blue', color: '#3b82f6' },
    { name: 'Orange', color: '#f59e0b' },
    { name: 'Red', color: '#ef4444' }
  ];

  devices = [
    { name: 'Apple Watch', connected: false },
    { name: 'Fitbit', connected: false },
    { name: 'Garmin', connected: true },
    { name: 'Samsung Galaxy Watch', connected: false }
  ];

  constructor(private userProfile: UserProfileService) {}

  setUnits(unit: string): void {
    this.units = unit;
    this.userProfile.saveProfile({ units: unit as any });
  }

  setAccent(color: { name: string; color: string }): void {
    this.selectedAccent = color.name;
    document.documentElement.style.setProperty('--primary-color', color.color);
  }

  clearData(): void {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      localStorage.clear();
      location.reload();
    }
  }
}
