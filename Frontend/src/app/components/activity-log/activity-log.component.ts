import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DailyLogService, DailyLog } from '../../services/daily-log.service';

@Component({
  selector: 'app-activity-log',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './activity-log.component.html',
  styleUrl: './activity-log.component.css'
})
export class ActivityLogComponent implements OnInit {
  dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  currentYear = new Date().getFullYear();
  currentMonth = new Date().getMonth();
  calendarCells: any[] = [];
  selectedDate = '';
  selectedLog: DailyLog | null = null;
  weeklyStats = { avgSleep: 0, avgHeartRate: 0, avgWater: 0, workoutDays: 0 };
  private activityData: any[] = [];

  constructor(private dailyLogService: DailyLogService) {}

  ngOnInit(): void {
    this.activityData = this.dailyLogService.getActivityCalendar();
    this.weeklyStats = this.dailyLogService.getWeeklyStats();
    this.buildCalendar();
  }

  prevMonth(): void { if (this.currentMonth === 0) { this.currentMonth = 11; this.currentYear--; } else { this.currentMonth--; } this.buildCalendar(); }
  nextMonth(): void { if (this.currentMonth === 11) { this.currentMonth = 0; this.currentYear++; } else { this.currentMonth++; } this.buildCalendar(); }

  selectDay(cell: any): void {
    if (!cell.day) return;
    this.selectedDate = cell.dateStr;
    this.selectedLog = this.dailyLogService.getLogByDate(cell.dateStr) || null;
  }

  private buildCalendar(): void {
    const firstDay = new Date(this.currentYear, this.currentMonth, 1).getDay();
    const daysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
    const today = new Date();
    this.calendarCells = [];

    for (let i = 0; i < firstDay; i++) this.calendarCells.push({ day: 0, dateStr: '', isToday: false });

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${this.currentYear}-${String(this.currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const isToday = today.getFullYear() === this.currentYear && today.getMonth() === this.currentMonth && today.getDate() === d;
      const activity = this.activityData.find(a => a.date === dateStr);
      this.calendarCells.push({
        day: d, dateStr, isToday,
        hasWorkout: activity?.hasWorkout || false,
        hasMeals: activity?.hasMeals || false,
        waterMet: activity?.waterMet || false
      });
    }
  }
}
