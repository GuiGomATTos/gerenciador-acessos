import { Component, OnInit } from '@angular/core';
import { DEFAULT_FILTRO_CLIENTES, FiltroClientes } from '../types/clientes-type';



@Component({
  selector: 'app-clientes',
  templateUrl: './clientes.component.html',
  styleUrls: ['./clientes.component.scss']
})
export class ClientesComponent implements OnInit {
  mostrarFormulario = false;
  filtro: FiltroClientes = {...DEFAULT_FILTRO_CLIENTES};
  cnpj: string = '';
  constructor() { }

  ngOnInit(): void {
  }

  buscarClientes(){

  }
  
  limparFiltros(){
    this.filtro = {...DEFAULT_FILTRO_CLIENTES};
  }

  exibirFormularioCadastrarCliente(){
    this.mostrarFormulario = true;
  }

  buscarDadosCliente(){

  }
}
