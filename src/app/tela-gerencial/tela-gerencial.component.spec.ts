import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TelaGerencialComponent } from './tela-gerencial.component';

describe('TelaGerencialComponent', () => {
  let component: TelaGerencialComponent;
  let fixture: ComponentFixture<TelaGerencialComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TelaGerencialComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TelaGerencialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
