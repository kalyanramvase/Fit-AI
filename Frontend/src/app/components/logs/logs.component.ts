import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DailyLogService, DailyLog } from '../../services/daily-log.service';

@Component({
  selector: 'app-logs',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './logs.component.html',
  styleUrl: './logs.component.css'
})
export class LogsComponent implements OnInit {
  logs: DailyLog[] = [];
  logForm: FormGroup;

  constructor(private fb: FormBuilder, private logService: DailyLogService) {
    this.logForm = this.fb.group({
      weight: ['', Validators.required],
      sleepHours: ['', Validators.required],
      heartRate: ['', Validators.required],
      hrv: ['', Validators.required],
      bloodPressure: ['', Validators.required],
      mood: ['Good', Validators.required],
      notes: ['']
    });
  }

  ngOnInit() {
    this.loadLogs();
  }

  loadLogs() {
    this.logService.getLogs().subscribe(data => this.logs = data);
  }

  onSubmit() {
    if (this.logForm.valid) {
      const logData = { 
        ...this.logForm.value, 
        userId: 'user-uuid-456', // Mock foreign key
        date: new Date().toISOString() 
      };
      this.logService.addLog(logData).subscribe(() => {
        this.logForm.reset({ mood: 'Good' });
        this.loadLogs();
      });
    }
  }
}
