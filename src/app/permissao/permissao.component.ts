import { Component, OnInit } from '@angular/core';
import { Permissao } from '../types/permissao-type';
import { PermissaoService } from '../services/permissao.service';
import { AlertComponent } from 'src/componentes/alert/alert.component';

@Component({
  selector: 'app-permissao',
  templateUrl: './permissao.component.html',
  styleUrls: ['./permissao.component.scss']
})
export class PermissaoComponent implements OnInit {

  permissoes: Permissao[] = [];
  nome:string = '';
  modoCadastro: boolean = false;

  constructor(
    private permissaoService: PermissaoService,
    private alerta: AlertComponent
  ) { }

  ngOnInit(): void {
    this.buscarPermissao();
  }

  buscarPermissao() {
    this.permissaoService.buscarPermissaoGeral('').subscribe({
      next: (dados: any[]) => {
        console.log('permissões:', dados);
        this.permissoes = dados;
      },
      error: (erro) => {
        console.error('Erro ao buscar permissões:', erro);
      }
    });
  }
  
  adicionarPermissao(): void {
    this.permissaoService.adicionarPermissaoGeral(this.nome).subscribe({
      next: (res) => {
        this.alerta.toast('Permissões salva com sucesso!', 'success');
        this.modoCadastro = false;
        this.nome = '';
        this.buscarPermissao(); 
      },
      error: (erro) => {
        if (erro.status === 409) {
          this.alerta.error('Nome da permissão já existe. Por favor, escolha outro nome.');
        }
        console.error('Erro ao adicionar permissão:', erro);
      }
    });
  }

pesquisarPermissoes() {
  const nomePesquisa = this.nome?.trim();

  if (!nomePesquisa) {
    this.buscarPermissao();
    return;
  }

  this.permissaoService.buscarPermissaoGeral(nomePesquisa).subscribe({
    next: (dados: any[]) => {
      this.permissoes = dados;
    },
    error: (erro) => {
      console.error('Erro ao pesquisar permissões:', erro);
    }
  });
}

  limparFiltros(){
    this.nome = '';
    this.buscarPermissao();
  }

  redirecionarCadastro(){
    this.modoCadastro = true;
  }

}