import { TestBed } from '@angular/core/testing';

import { MedinaService } from './medina-service';

describe('MedinaService', () => {
  let service: MedinaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MedinaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
