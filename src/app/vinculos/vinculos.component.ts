import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl } from '@angular/forms';

import { AlertComponent } from 'src/componentes/alert/alert.component';

import { SistemaService } from '../services/sistema.service';
import { BaseSistema, DEFAULT_SISTEMA } from '../types/sistema-type';

import { Permissao, PermissaoModulo, SistemaPermissao } from '../types/permissao-type';
import { PermissaoService } from '../services/permissao.service';

import { DEFAULT_MODULO, FiltroModulos, Modulo } from '../types/modulos-type';
import { ModulosService } from '../services/modulos.service';

@Component({
  selector: 'app-vinculos',
  templateUrl: './vinculos.component.html',
  styleUrls: ['./vinculos.component.scss'],
})
export class VinculosComponent implements OnInit {

  modalAberto = true;
  tipoSelecionado: 'sistema' | 'modulo' | null = null;
  modoVinculo = false;

  sistemas: BaseSistema[] = [];
  permissoes: Permissao[] = [];

  modulo: Modulo[] = [];
  modulosFiltrados: Modulo[] = [];

  moduloFiltroCtrl = new FormControl('');
  idModuloSelecionado: string | number | null = null;
  permissoesSelecionadasIds: number[] = [];
  permissoesSelecionadasIdsOriginais: number[] = [];
  selecoesModificadas = false;
  ignoreNextSelecionadasEvent = false;

  permissoesSelecionadas: Permissao[] = [];

  abrirArvorePermissao = false;

  dadosModuloBusca: FiltroModulos = { ...DEFAULT_MODULO };

  dadosSistemaPermissao: SistemaPermissao = {
    id_sistema: '',
    nome: '',
    descricao: '',
    id_pai: null
  };

  constructor(
    private router: Router,
    private alerta: AlertComponent,
    private sistemaService: SistemaService,
    private permissaoService: PermissaoService,
    private moduloService: ModulosService
  ) {}

  ngOnInit(): void {
    this.modalAberto = true;

    this.buscarSistemas();
    this.buscarPermissoes();

    this.moduloFiltroCtrl.valueChanges.subscribe((valor) => {
      this.filtrarModulos(valor || '');
    });
  }

  selecionarTipo(tipo: 'sistema' | 'modulo'): void {
    this.tipoSelecionado = tipo;
    this.modalAberto = false;
    this.modoVinculo = false;

    this.idModuloSelecionado = null;
    this.permissoesSelecionadas = [];

    if (tipo === 'modulo') {
      this.buscarModulo();
    }
  }

  voltarTelaPrincipal(): void {
    this.router.navigate(['/gerencial']);
  }

  abrirModalNovamente(): void {
    this.modalAberto = true;
    this.modoVinculo = false;
    this.abrirArvorePermissao = false;
    this.tipoSelecionado = null;
    this.idModuloSelecionado = null;
    this.permissoesSelecionadas = [];
    this.limparFormulario();
  }

  redirecionaPermissao(): void {
    this.modoVinculo = true;
    this.abrirArvorePermissao = false;
    this.limparFormulario();
  }

  voltarLista(): void {
    this.modoVinculo = false;
    this.abrirArvorePermissao = false;
    this.limparFormulario();

    this.buscarPermissoes();
  }

  buscarSistemas(): void {
    this.sistemaService.buscarSistemas({ ...DEFAULT_SISTEMA }).subscribe({
      next: (sistemas: BaseSistema[]) => {
        this.sistemas = sistemas;
      },
      error: (erro) => {
        console.error('Erro ao buscar sistemas:', erro);
        this.alerta.toast('Erro ao buscar sistemas!', 'error');
      }
    });
  }

  buscarPermissoes(): void {
    this.permissaoService.buscarPermissao().subscribe({
      next: (permissoes: Permissao[]) => {
        this.permissoes = permissoes;
      },
      error: (erro) => {
        console.error('Erro ao buscar permissões:', erro);
        this.alerta.toast('Erro ao buscar permissões!', 'error');
      }
    });
  }

  buscarModulo(): void {
    this.moduloService.buscarModulos(this.dadosModuloBusca).subscribe({
      next: (data: Modulo[]) => {
        this.modulo = data;
        this.modulosFiltrados = data;
      },
      error: (erro) => {
        console.error('Erro ao buscar módulos:', erro);
        this.alerta.toast('Erro ao buscar módulos!', 'error');
      }
    });
  }

  filtrarModulos(valor: string): void {
    if (!valor || valor.trim() === '') {
      this.modulosFiltrados = this.modulo;
      return;
    }

    const filtro = valor.toLowerCase().trim();

    this.modulosFiltrados = this.modulo.filter((modulo: Modulo) =>
      modulo.nome?.toLowerCase().includes(filtro)
    );
  }

  aoSelecionarModulo(): void {
    this.permissoesSelecionadas = [];
    this.permissoesSelecionadasIds = [];
    this.permissoesSelecionadasIdsOriginais = [];
    this.selecoesModificadas = false;
    this.ignoreNextSelecionadasEvent = true;

    this.permissaoService.buscaPermissaoModulos(this.idModuloSelecionado).subscribe((data: PermissaoModulo[]) => {
      this.permissoesSelecionadasIds = data.map(item => item.id_permissao);
      this.permissoesSelecionadasIdsOriginais = [...this.permissoesSelecionadasIds].sort((a, b) => a - b);
      this.selecoesModificadas = false;
      console.log('Permissões do módulo:', this.permissoesSelecionadasIds);
    });
  }

  receberPermissoesSelecionadas(permissoes: Permissao[]): void {
    if (this.ignoreNextSelecionadasEvent) {
      this.ignoreNextSelecionadasEvent = false;
      this.permissoesSelecionadas = permissoes;
      return;
    }

    this.permissoesSelecionadas = permissoes;
    const selecionadasIds = this.permissoesSelecionadas
      .map(permissao => permissao.id)
      .sort((a, b) => a - b);

    this.selecoesModificadas = !this.arraysEqual(this.permissoesSelecionadasIdsOriginais, selecionadasIds);
    console.log('Seleções modificadas:', this.selecoesModificadas);
  }

  private arraysEqual(a: number[], b: number[]): boolean {
    if (a.length !== b.length) {
      return false;
    }
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) {
        return false;
      }
    }
    return true;
  }

  salvarPermissaoModulo(): void {
    if (!this.idModuloSelecionado) {
      this.alerta.toast('Selecione um módulo!', 'warning');
      return;
    }

    const permissaoIdsAtuais = this.permissoesSelecionadas.map(permissao => permissao.id);
    const permissaoIdsOriginais = this.permissoesSelecionadasIdsOriginais;

    // Encontrar permissões adicionadas (estão em atual mas não em original)
    const permissoesParaAdicionar = permissaoIdsAtuais.filter(id => !permissaoIdsOriginais.includes(id));
    // Encontrar permissões removidas (estão em original mas não em atual)
    const permissoesParaRemover = permissaoIdsOriginais.filter(id => !permissaoIdsAtuais.includes(id));

    const totalOperacoes = permissoesParaAdicionar.length + permissoesParaRemover.length;
    if (totalOperacoes === 0) {
      this.alerta.toast('Nenhuma alteração a salvar!', 'info');
      return;
    }

    let operacoesCompletas = 0;
    let sucessos = 0;
    let erros = 0;
    const idModuloNum = Number(this.idModuloSelecionado);

    const verificarConclusao = () => {
      if (operacoesCompletas === totalOperacoes) {
        if (erros === 0) {
          this.alerta.toast(`${sucessos} operação(ões) concluída(s) com sucesso!`, 'success');
          this.limparFormulario();
          this.selecoesModificadas = false;
          this.aoSelecionarModulo();
        } else {
          this.alerta.toast(`${sucessos} sucesso(s), ${erros} erro(s)!`, 'warning');
        }
      }
    };

    // Adicionar novas permissões
    permissoesParaAdicionar.forEach(id_permissao => {
      const payload = {
        id_modulo: idModuloNum,
        id_permissao: id_permissao
      };

      this.permissaoService.adicionarPermissaoModulos(payload).subscribe({
        next: () => {
          sucessos++;
          operacoesCompletas++;
          verificarConclusao();
        },
        error: (erro) => {
          console.error('Erro ao adicionar permissão:', erro);
          erros++;
          operacoesCompletas++;
          verificarConclusao();
        }
      });
    });

    // Remover permissões
    permissoesParaRemover.forEach(id_permissao => {
      this.permissaoService.removerPermissaoModulos(idModuloNum, id_permissao).subscribe({
        next: () => {
          sucessos++;
          operacoesCompletas++;
          verificarConclusao();
        },
        error: (erro) => {
          console.error('Erro ao remover permissão:', erro);
          erros++;
          operacoesCompletas++;
          verificarConclusao();
        }
      });
    });
  }

  openArvorePermissao(): void {
    this.buscarPermissoes();
    this.abrirArvorePermissao = true;
  }

  abrirCadastroPermissao(novaPermissao: SistemaPermissao): void {
    this.permissaoService.adicionarPermissao(novaPermissao).subscribe({
      next: () => {
        this.alerta.toast('Permissão filha salva com sucesso!', 'success');

        this.buscarPermissoes();

        this.abrirArvorePermissao = true;
      },
      error: (erro) => {
        console.error('Erro ao salvar permissão filha:', erro);
        this.alerta.toast('Erro ao salvar permissão filha!', 'error');
      }
    });
  }

  salvarPermissao(): void {
    if (!this.dadosSistemaPermissao.id_sistema) {
      this.alerta.toast('Selecione um sistema!', 'warning');
      return;
    }

    if (!this.dadosSistemaPermissao.nome?.trim()) {
      this.alerta.toast('Informe o nome da permissão!', 'warning');
      return;
    }

    if (!this.dadosSistemaPermissao.descricao?.trim()) {
      this.alerta.toast('Informe a descrição da permissão!', 'warning');
      return;
    }

    this.permissaoService.adicionarPermissao(this.dadosSistemaPermissao).subscribe({
      next: () => {
        this.alerta.toast('Permissão salva com sucesso!', 'success');

        this.limparFormulario();

        this.buscarPermissoes();
      },
      error: (erro) => {
        console.error('Erro ao salvar permissão:', erro);
        this.alerta.toast('Erro ao salvar permissão!', 'error');
      }
    });
  }

  limparFormulario(): void {
    this.dadosSistemaPermissao = {
      id_sistema: '',
      nome: '',
      descricao: '',
      id_pai: null
    };

    this.moduloFiltroCtrl.setValue('');
    this.idModuloSelecionado = null;
    this.permissoesSelecionadas = [];
    this.modulosFiltrados = this.modulo;
  }
}