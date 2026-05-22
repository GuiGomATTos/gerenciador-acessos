import { Component, OnInit } from '@angular/core';
import { BaseSistema, CadastrarSistema, DEFAULT_SISTEMA, FiltroSistema, Sistemas } from '../types/sistema-type';
import { AlertComponent } from 'src/componentes/alert/alert.component';
import { SistemaService } from '../services/sistema.service';
import { MatTableDataSource } from '@angular/material/table';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-sistema',
  templateUrl: './sistema.component.html',
  styleUrls: ['./sistema.component.scss']
})
export class SistemaComponent implements OnInit {

  filtro: FiltroSistema = {...DEFAULT_SISTEMA};
  mostrarFormulario = false;
  dadosPaginados: any[] = [];
  sistemas: BaseSistema[] = [];

  paginaAtual = 1;
  itensPorPagina = 5;

  dataSource = new MatTableDataSource<BaseSistema>([]);
  modoEditar = false;
  dadosEdicao: BaseSistema | null = null;
  cadastro: CadastrarSistema = this.getCadastroInicial();

  constructor(
    private sistemaService: SistemaService,
    private alerta: AlertComponent
  ) { }

  ngOnInit(): void {
    this.buscarSistemas();
  }

  getFiltroInicial(): FiltroSistema {
    return {
      id: '',
      nome: '',
      descricao: ''
    };
  }

  limparFiltros() {
    this.filtro = this.getFiltroInicial();
    this.buscarSistemas();
  }

  buscarSistemas(){
    this.sistemaService.buscarSistemas(this.filtro).subscribe(  
      (sistemas: BaseSistema[] = []) => {
        this.sistemas = sistemas;
        this.dataSource.data = sistemas;

        this.atualizarPaginacao();
      }
    );
  }

  exibirFormularioCadastrarSistema(){
    this.mostrarFormulario = true;
    this.modoEditar = false;
    this.cadastro = this.getCadastroInicial();
  }

  exibirFiltros(): void {
    this.mostrarFormulario = false;
    this.modoEditar = false;
    this.cadastro = this.getCadastroInicial();
  }

  atualizarPaginacao(){
    const inicio = (this.paginaAtual - 1) * this.itensPorPagina;
    const fim = inicio + this.itensPorPagina;
    this.dadosPaginados = this.dataSource.data.slice(inicio, fim);
  }

  onPaginaChange(pagina: number){
    this.paginaAtual = pagina;
    this.atualizarPaginacao();
  }
  
  editar(sistema: Sistemas) {
    this.mostrarFormulario = true;
    this.modoEditar = true;
    this.dadosEdicao = sistema;

    this.cadastro = { 
      id_sistema: sistema.id,
      nome: sistema.nome,
      descricao: sistema.descricao
    };

  }

  excluir(sistema: Sistemas) {
    this.alerta.buttonYesAndNo('Deseja realmente excluir este sistema?').then((result) => {
      if (!result.isConfirmed) return;

      this.sistemaService.excluirSistema(sistema.id).subscribe({
        next: () => {
          this.buscarSistemas();
          this.alerta.toast('Sistema excluído com sucesso!', 'success');
        },
        error: (err) => {
          if (err.status === 409) {
            this.alerta.error('Impossível excluir, há módulos vinculados a este sistema.', 'Atenção!');
          } else {
            this.alerta.toast('Erro ao excluir sistema.', 'error');
          }
        }
      });
    });
  }

  salvar(form: NgForm): void {
    if (form.invalid) {
      Object.values(form.controls).forEach(control => {
        control.markAsTouched();
      });
      this.alerta.toast('Preencha todos os campos obrigatórios antes de salvar.','error');
      return;
    }

    if (this.modoEditar) {
      if (!this.dadosEdicao?.id) {
        this.alerta.error('Sistema inválido para edição.');
        return;
      }

      // Ensure we don't send id in the body; use dadosEdicao.id in the URL
      const payload = { ...this.cadastro } as any;
      delete payload.id;
      delete payload.id_sistema;

      this.sistemaService.editarSistema(this.dadosEdicao.id, payload).subscribe({
        next: () => {
          this.alerta.toast('Sistema editado com sucesso!','success');
          this.buscarSistemas();
          this.fecharFormulario();
        },
        error: () => {
          this.alerta.error('Falha ao editar o sistema.');
        }
      });

    } else {
      // Create: ensure payload doesn't contain id
      const payload = { ...this.cadastro } as any;
      delete payload.id;
      delete payload.id_sistema;

      this.sistemaService.salvarSistema(payload).subscribe({
        next: () => {
          this.alerta.toast('Sistema salvo com sucesso!','success');
          this.buscarSistemas();
          this.fecharFormulario();
        },
        error: () => {
          this.alerta.error('Falha ao salvar o sistema.');
        }
      });
    }
  }

  getCadastroInicial(): CadastrarSistema {
    return {
      nome: '',
      descricao: ''
    };
  }

  fecharFormulario(){
    this.mostrarFormulario = false;
    this.modoEditar = false;
    this.dadosEdicao = null;
    this.cadastro = this.getCadastroInicial();
  }

}
