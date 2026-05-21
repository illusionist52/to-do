import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkincareBoard } from './skincare-board';

describe('SkincareBoard', () => {
  let component: SkincareBoard;
  let fixture: ComponentFixture<SkincareBoard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkincareBoard],
    }).compileComponents();

    fixture = TestBed.createComponent(SkincareBoard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
