import { Component, OnInit } from '@angular/core';
import { FiltroClientes } from '../types/clientes-type';

@Component({
  selector: 'app-tela-gerencial',
  templateUrl: './tela-gerencial.component.html',
  styleUrls: ['./tela-gerencial.component.scss']
})
export class TelaGerencialComponent implements OnInit {
  filtro: FiltroClientes = {
    cnpj: '',
    nome: '',
    nomeFantasia: '',
    documentoCodigo: ''
  };
  constructor() { }

  ngOnInit(): void {
  }

  salvar() {
    console.log('Dados da empresa:', this.filtro);
    // aqui você pode enviar para API ou armazenar
  }
  

}
