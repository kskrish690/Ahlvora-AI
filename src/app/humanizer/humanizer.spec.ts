import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HumanizerComponent } from './humanizer';

describe('HumanizerComponent', () => {
  let component: HumanizerComponent;
  let fixture: ComponentFixture<HumanizerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HumanizerComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(HumanizerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});