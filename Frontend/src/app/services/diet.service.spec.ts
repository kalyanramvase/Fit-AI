import { TestBed } from '@angular/core/testing';
import { DietService } from './diet.service';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('DietService', () => {
  let service: DietService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        DietService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(DietService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
