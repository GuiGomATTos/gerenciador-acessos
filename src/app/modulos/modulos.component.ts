import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { NgForm } from '@angular/forms';

import {
  CadastroModulo,
  FiltroModulos,
  Modulo
} from '../types/modulos-type';

import { DEFAULT_SISTEMA_FILTER, Sistemas } from '../types/sistema-type';

import { ModulosService } from '../services/modulos.service';
import { SistemaService } from '../services/sistema.service';

import { AlertComponent } from 'src/componentes/alert/alert.component';

@Component({
  selector: 'app-modulos',
  templateUrl: './modulos.component.html',
  styleUrls: ['./modulos.component.scss']
})
export class ModulosComponent implements OnInit {

  filtro: FiltroModulos = this.getFiltroInicial();

  cadastro: CadastroModulo = this.getCadastroInicial();

  sistemas: Sistemas[] = [];

  dataSource = new MatTableDataSource<Modulo>([]);

  mostrarFormulario = false;
  modoEditar = false;

  dadosEdicao: Modulo | null = null;

  displayedColumns: string[] = [
    'id',
    'id_sistema',
    'nome',
    'descricao',
    'acoes'
  ];

  constructor(
    private moduloService: ModulosService,
    private sistemaService: SistemaService,
    private alerta: AlertComponent
  ) {}

  ngOnInit(): void {
    this.buscarModulos();
    this.buscarSistemas();
  }

  buscarSistemas(): void {
    this.sistemaService.buscarSistemas({...DEFAULT_SISTEMA_FILTER}).subscribe((sistemas: Sistemas[]) => {
        this.sistemas = sistemas;
      });
  }

  buscarModulos(): void {
    this.moduloService.buscarModulos(this.filtro).subscribe((modulos: Modulo[]) => {
        this.dataSource.data = modulos;
    });
  }

  limparFiltros(): void {
    this.filtro = this.getFiltroInicial();
  }

  exibirFormularioCadastrarModulo(): void {

    this.mostrarFormulario = true;
    this.modoEditar = false;

    this.resetCadastro();
  }

  exibirFiltros(): void {
    this.fecharFormulario();
  }

  editar(modulo: Modulo): void {
    this.mostrarFormulario = true;
    this.modoEditar = true;
    this.dadosEdicao = modulo;

    this.cadastro = {
      id: modulo.id,
      id_sistema: modulo.id_sistema,
      nome: modulo.nome,
      descricao: modulo.descricao
    };
  }

  salvar(form: NgForm): void {
    this.modoEditar? this.salvarEdicao(): this.salvarModulo(form);
  }

  salvarModulo(form: NgForm): void {

    if (form.invalid) {
      Object.values(form.controls).forEach(control => {
      control.markAsTouched();
      });
      this.alerta.toast('Preencha todos os campos obrigatórios antes de salvar.','error');
      return;
    }

    this.moduloService.salvarModulo(this.cadastro).subscribe({
        next: () => {
          this.alerta.toast('Módulo salvo com sucesso!','success');
          this.buscarModulos();
          this.fecharFormulario();
        },
        error: () => {
          this.alerta.error('Falha ao salvar o módulo.');
        }
      });
  }

  salvarEdicao(): void {
    if (!this.dadosEdicao) return;
    this.moduloService.editarModulo(this.dadosEdicao.id, this.cadastro).subscribe({
        next: () => {
          this.alerta.toast('Módulo editado com sucesso!','success');
          this.buscarModulos();
          this.fecharFormulario();
        },
        error: () => {
          this.alerta.error('Falha ao editar o módulo.');
        }
    });
  }

  excluir(modulo: Modulo): void {
    this.alerta.buttonYesAndNo('Deseja realmente excluir este módulo?').then((result) => {
        if (!result.isConfirmed) return;
        this.moduloService.excluirModulo(modulo.id).subscribe(() => {
            this.buscarModulos();
            this.alerta.toast('Módulo excluído com sucesso!','success');
          });
      });
  }

  resetCadastro(): void {
    this.cadastro = this.getCadastroInicial();
  }

  fecharFormulario(): void {

    this.mostrarFormulario = false;
    this.modoEditar = false;
    this.dadosEdicao = null;

    this.resetCadastro();
  }

  getFiltroInicial(): FiltroModulos {
    return {
      id: '',
      id_sistema: '',
      nome: '',
      descricao: ''
    };
  }

  getCadastroInicial(): CadastroModulo {
    return {
      id_sistema: '',
      nome: '',
      descricao: ''
    };
  }
  
}