import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArvorePermissaoComponent } from './arvore-permissao.component';

describe('ArvorePermissaoComponent', () => {
  let component: ArvorePermissaoComponent;
  let fixture: ComponentFixture<ArvorePermissaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ArvorePermissaoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArvorePermissaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
