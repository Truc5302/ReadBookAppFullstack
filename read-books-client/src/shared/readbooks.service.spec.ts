import { TestBed } from '@angular/core/testing';

import { ReadbooksService } from './readbooks.service';

describe('ReadbooksService', () => {
  let service: ReadbooksService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReadbooksService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
