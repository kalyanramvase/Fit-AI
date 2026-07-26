import { TestBed } from '@angular/core/testing';
import { DailyLogService } from './daily-log.service';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('DailyLogService', () => {
  let service: DailyLogService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        DailyLogService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(DailyLogService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
