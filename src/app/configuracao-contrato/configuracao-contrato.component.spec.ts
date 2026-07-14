import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfiguracaoContratoComponent } from './configuracao-contrato.component';

describe('ConfiguracaoContratoComponent', () => {
  let component: ConfiguracaoContratoComponent;
  let fixture: ComponentFixture<ConfiguracaoContratoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfiguracaoContratoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfiguracaoContratoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
