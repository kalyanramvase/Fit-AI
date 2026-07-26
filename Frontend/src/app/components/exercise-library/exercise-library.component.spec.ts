import { TestBed } from '@angular/core/testing';
import { ExerciseLibraryComponent } from './exercise-library.component';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

describe('ExerciseLibraryComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExerciseLibraryComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([])
      ]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ExerciseLibraryComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
