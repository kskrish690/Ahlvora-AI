import { TestBed } from '@angular/core/testing';

import { Humanizer } from './humanizer';

describe('Humanizer', () => {
  let service: Humanizer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Humanizer);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
