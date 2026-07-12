import { TestBed } from '@angular/core/testing';

import { HumanizerService } from './humanizer';

describe('HumanizerService', () => {

  let service: HumanizerService;

  beforeEach(() => {

    TestBed.configureTestingModule({});

    service = TestBed.inject(HumanizerService);

  });

  it('should be created', () => {

    expect(service).toBeTruthy();

  });

});