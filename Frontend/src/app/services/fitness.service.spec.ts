import { TestBed } from '@angular/core/testing';
import { FitnessService } from './fitness.service';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('FitnessService', () => {
  let service: FitnessService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        FitnessService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(FitnessService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
