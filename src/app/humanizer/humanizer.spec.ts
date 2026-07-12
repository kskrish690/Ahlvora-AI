import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Humanizer } from './humanizer';

describe('Humanizer', () => {
  let component: Humanizer;
  let fixture: ComponentFixture<Humanizer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Humanizer],
    }).compileComponents();

    fixture = TestBed.createComponent(Humanizer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
