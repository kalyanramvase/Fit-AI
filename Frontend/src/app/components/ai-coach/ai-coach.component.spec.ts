import { TestBed } from '@angular/core/testing';
import { AiCoachComponent } from './ai-coach.component';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

describe('AiCoachComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiCoachComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([])
      ]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(AiCoachComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
