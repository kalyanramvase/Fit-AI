import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent {
  features = [
    {
      icon: 'monitor_heart',
      title: 'Biometric Analysis',
      description: 'Our AI tracks your heart rate, sleep, and steps to dynamically adjust your daily goals.'
    },
    {
      icon: 'restaurant_menu',
      title: 'Dietitian Agent',
      description: 'Get automated, perfectly balanced daily meal plans tailored to your specific macro limits.'
    },
    {
      icon: 'fitness_center',
      title: 'Workout Agent',
      description: 'Custom exercise modules streamed from AWS S3, designed to push you without overtraining.'
    }
  ];

  testimonials = [
    {
      name: 'Sarah J.',
      role: 'Marathon Runner',
      quote: 'SportFit AI completely changed how I train. The biometric feedback stops me from burning out.',
      avatar: 'S'
    },
    {
      name: 'Marcus T.',
      role: 'Fitness Enthusiast',
      quote: 'The Dietitian Agent is like having a personal chef. My macros have never been this dialled in.',
      avatar: 'M'
    }
  ];
}
