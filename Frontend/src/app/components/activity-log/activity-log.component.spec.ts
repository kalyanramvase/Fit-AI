import { TestBed } from '@angular/core/testing';
import { ActivityLogComponent } from './activity-log.component';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

describe('ActivityLogComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActivityLogComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([])
      ]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ActivityLogComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
