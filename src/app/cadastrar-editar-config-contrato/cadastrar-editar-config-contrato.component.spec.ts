import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CadastrarEditarConfigContratoComponent } from './cadastrar-editar-config-contrato.component';

describe('CadastrarEditarConfigContratoComponent', () => {
  let component: CadastrarEditarConfigContratoComponent;
  let fixture: ComponentFixture<CadastrarEditarConfigContratoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CadastrarEditarConfigContratoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CadastrarEditarConfigContratoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
