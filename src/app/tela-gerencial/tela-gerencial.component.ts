import { Component, OnInit } from '@angular/core';

import {
  DEFAULT_FILTRO_CLIENTES,
  FiltroClientes,
  ClienteContrato
} from '../types/clientes-type';

import {
  DadosContratoSelecionado
} from '../types/contratos-type';

import { ContratosService } from '../services/contratos.service';
import { ClientesService } from '../services/clientes.service';

@Component({
  selector: 'app-tela-gerencial',
  templateUrl: './tela-gerencial.component.html',
  styleUrls: ['./tela-gerencial.component.scss']
})
export class TelaGerencialComponent implements OnInit {

  filtro: FiltroClientes = { ...DEFAULT_FILTRO_CLIENTES };

  modoEditar = false;
  abrirTelaCadastro = false;

  dadosEdicao: DadosContratoSelecionado | null = null;

  dadosClientes: ClienteContrato[] = [];
  todosClientes: ClienteContrato[] = [];

  contratosCnpj: DadosContratoSelecionado[] = [];

  constructor(
    private contrato: ContratosService,
    private cliente: ClientesService
  ) {}

  ngOnInit(): void {
    this.carregarClientes();
  }

  carregarClientes(): void {
    this.cliente.buscarClientes('').subscribe({
      next: (data: ClienteContrato[]) => {
        this.todosClientes = data;
        this.dadosClientes = data;
      },
      error: (erro) => {
        console.error('Erro ao buscar clientes:', erro);
      }
    });
  }

  pesquisarClientes(): void {
    const documento = this.filtro.documento?.toLowerCase().trim() || '';

    this.dadosClientes = this.todosClientes.filter(cliente => {
      const documentoCliente = cliente.documento?.toLowerCase() || '';
      const filtraDocumento = !documento || documentoCliente.includes(documento);

      return filtraDocumento;
    });
  }

  limparFiltros(): void {
    this.filtro = { ...DEFAULT_FILTRO_CLIENTES };
    this.dadosClientes = [...this.todosClientes];
  }

  abrirModoEditar(dados: ClienteContrato): void {
    this.modoEditar = true;

    this.contrato.buscarDadosContratosCnpj(dados.documento).subscribe({
      next: (data: DadosContratoSelecionado[]) => {
        this.contratosCnpj = data;
      },
      error: (erro) => {
        console.error('Erro ao buscar contratos do CNPJ:', erro);
      }
    });
  }

  editarContrato(c: DadosContratoSelecionado): void {
    this.dadosEdicao = c;
    this.abrirTelaCadastro = true;
  }

  sairModoSelecaoContrato(): void {
    this.modoEditar = false;
    this.contratosCnpj = [];
  }

  redirecionarCadastro(): void {
    window.location.href = '/cadastro-acessos';
  }
}