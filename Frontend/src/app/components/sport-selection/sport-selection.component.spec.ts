import { TestBed } from '@angular/core/testing';
import { SportSelectionComponent } from './sport-selection.component';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

describe('SportSelectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SportSelectionComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([])
      ]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(SportSelectionComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
