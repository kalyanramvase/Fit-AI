import { TestBed } from '@angular/core/testing';
import { DieticianAgentService } from './dietician-agent.service';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('DieticianAgentService', () => {
  let service: DieticianAgentService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        DieticianAgentService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(DieticianAgentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
