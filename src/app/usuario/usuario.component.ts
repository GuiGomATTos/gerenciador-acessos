import { Component, OnInit } from '@angular/core';
import { CadastrarUsuario, FiltroUsuarios, Usuarios } from '../types/usuario-type';
import { MatTableDataSource } from '@angular/material/table';
import { UsuarioService } from '../services/usuario.service';
import { AlertComponent } from 'src/componentes/alert/alert.component';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-usuario',
  templateUrl: './usuario.component.html',
  styleUrls: ['./usuario.component.scss']
})
export class UsuarioComponent implements OnInit {

  filtro: FiltroUsuarios = this.getFiltroInicial();
  mostrarFormulario = false;
  dadosPaginados: Usuarios[] = [];
  paginaAtual = 1;
  itensPorPagina = 5;
  modoEditar = false;
  dadosEdicao: Usuarios | null = null;

  dataSource = new MatTableDataSource<Usuarios>([]);
  cadastro: CadastrarUsuario = this.getCadastroInicial();
  
  constructor(
    private usuarioService: UsuarioService,
    private alerta: AlertComponent
  ) { }

  ngOnInit(): void {
    this.buscarUsuario();
  }

  buscarUsuario() {
    this.usuarioService.buscaUsuarios(this.filtro).subscribe((dados: Usuarios[]) => {
        this.dataSource.data = dados;
        this.paginaAtual = 1;
        this.atualizarPaginacao();
    });
  }

  limparFiltros() {
    this.filtro = this.getFiltroInicial();
    this.buscarUsuario();
  }

  getFiltroInicial(){
    return {
      id: '',
      nome: ''
    };
  }

  exibirFormularioCadastrarUsuario() {
    this.modoEditar = false;
    this.mostrarFormulario = true;
    this.resetCadastro();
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

  excluir(usuario: Usuarios){
    this.alerta.buttonYesAndNo('Deseja excluir o usuário?').then((result) => {
      if (result.isConfirmed) {
        this.usuarioService.excluirUsuario(usuario.id).subscribe(() => {
          this.alerta.success('Usuário excluído com sucesso!');
          this.buscarUsuario();
        }, (error) => {
          this.alerta.error('Erro ao excluir usuário. Tente novamente.');
        });
      }
    });
  }

  editar(usuario: Usuarios){
    this.mostrarFormulario = true;
    this.modoEditar = true;
    this.dadosEdicao = usuario;

    this.cadastro = {
      nome: usuario.nome,
      login: usuario.login,
      senha: usuario.senha,
    };
  }

  exibirFiltros(): void {   
    this.mostrarFormulario = false; 
    this.modoEditar = false;
    this.dadosEdicao = null;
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
        this.alerta.error('Usuário inválido para edição.');
        return;
      }

      const payload = { ...this.cadastro } as any;
      delete payload.id;

      this.usuarioService.editarUsuario(this.dadosEdicao.id, payload).subscribe({
        next: () => {
          this.alerta.toast('Usuário editado com sucesso!','success');
          this.buscarUsuario();
          this.fecharFormulario();
        },
        error: () => {
          this.alerta.error('Falha ao editar o usuário.');
        }
      });

    } else {
      const payload = { ...this.cadastro } as any;
      delete payload.id;

      this.usuarioService.salvarUsuario(payload).subscribe({
        next: () => {
          this.alerta.toast('Usuário salvo com sucesso!','success');
          this.buscarUsuario();
          this.fecharFormulario();
        },
        error: () => {
          this.alerta.error('Falha ao salvar o usuário.');
        }
      });
    }
  }


    fecharFormulario() {

    this.mostrarFormulario = false;
    this.modoEditar = false;
    this.dadosEdicao = null;

    this.resetCadastro();
  }

    resetCadastro() {
    this.cadastro = this.getCadastroInicial();
  }

    getCadastroInicial(): CadastrarUsuario {
      return {
        nome: '',
        login: '',
        senha: '',
      };
    }

}
