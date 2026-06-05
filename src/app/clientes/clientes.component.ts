import { Component, OnInit } from '@angular/core';
import { DEFAULT_FILTRO_CLIENTES, FiltroClientes } from '../types/clientes-type';
import { ClientesService } from '../services/clientes.service';

@Component({
  selector: 'app-clientes',
  templateUrl: './clientes.component.html',
  styleUrls: ['./clientes.component.scss']
})
export class ClientesComponent implements OnInit {

  mostrarFormulario = false;
  filtro: FiltroClientes = { ...DEFAULT_FILTRO_CLIENTES };
  dadosCliente: any[] = [];

  constructor(
    private clientesService: ClientesService
  ) {}

  ngOnInit(): void {
    this.buscarDadosCliente();
  }

  buscarDadosCliente(): void {
    const cnpj = this.filtro.documento || '';

    this.clientesService.buscarClientes(cnpj).subscribe({
      next: (dados) => {
        this.dadosCliente = Array.isArray(dados) ? dados : [dados];
      }
    });
  }

  limparFiltros(): void {
    this.filtro = { ...DEFAULT_FILTRO_CLIENTES };
    this.buscarDadosCliente();
  }
}