import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ConfiguracaoContratoService } from '../services/configuracao-contrato.service';
import { ConfigContrato, DEFAULT_CONFIG } from '../types/configuracao-contrato-type';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-configuracao-contrato',
  templateUrl: './configuracao-contrato.component.html',
  styleUrls: ['./configuracao-contrato.component.scss']
})
export class ConfiguracaoContratoComponent implements OnInit {

  filtro: ConfigContrato = {...DEFAULT_CONFIG}
  dadosConfiguracao: ConfigContrato[] = [];
  dataSource = new MatTableDataSource<ConfigContrato>([]);
  paginaAtual = 1;
  itensPorPagina = 5;
  dadosPaginados: any[] = [];

  constructor(
    private router: Router,
    private configuracaoContratoService: ConfiguracaoContratoService,
  ) { 
    
  }

  ngOnInit(): void {
    this.configuracaoContratoService.buscarConfiguracaoContrato(this.filtro).subscribe((data: ConfigContrato[]) => { 
      this.dataSource.data = data;
      this.atualizarPaginacao();
    })
  }

  abrirFormulario(idContrato:string = ''){
      this.router.navigate(['/cadastrar-contrato', idContrato]);
  }

  buscarConfiguracoes(){
    this.configuracaoContratoService.buscarConfiguracaoContrato(this.filtro).subscribe((data: ConfigContrato[]) => {
      this.dataSource.data = data;
      this.atualizarPaginacao();
    });
  }

  onPaginaChange(pagina: number) {
    this.paginaAtual = pagina;
    this.atualizarPaginacao();
  }

  atualizarPaginacao() {
    const inicio = (this.paginaAtual - 1) * this.itensPorPagina;
    const fim = inicio + this.itensPorPagina;
    this.dadosPaginados = this.dataSource.data.slice(inicio, fim);
  }
}
