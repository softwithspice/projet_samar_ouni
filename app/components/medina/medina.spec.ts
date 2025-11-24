import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Medina } from './medina';

describe('Medina', () => {
  let component: Medina;
  let fixture: ComponentFixture<Medina>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Medina]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Medina);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
