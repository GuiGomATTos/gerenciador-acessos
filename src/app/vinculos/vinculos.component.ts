import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl } from '@angular/forms';

import { AlertComponent } from 'src/componentes/alert/alert.component';
import { SistemaService } from '../services/sistema.service';
import { PermissaoService } from '../services/permissao.service';
import { ModulosService } from '../services/modulos.service';

import { BaseSistema, DEFAULT_SISTEMA } from '../types/sistema-type';
import { Permissao, PermissaoModulo, SistemaPermissao } from '../types/permissao-type';
import { DEFAULT_MODULO, FiltroModulos, Modulo } from '../types/modulos-type';

@Component({
  selector: 'app-vinculos',
  templateUrl: './vinculos.component.html',
  styleUrls: ['./vinculos.component.scss']
})
export class VinculosComponent implements OnInit {

  modalAberto = true;
  tipoSelecionado: 'sistema' | 'modulo' | null = null;
  modoVinculo = false;

  sistemas: BaseSistema[] = [];
  sistemasFiltrados: BaseSistema[] = [];
  sistemaFiltroCtrl = new FormControl('');

  permissoes: Permissao[] = [];
  permissoesNomeFiltradas: Permissao[] = [];
  permissaoNomeFiltroCtrl = new FormControl('');

  modulo: Modulo[] = [];
  modulosFiltrados: Modulo[] = [];
  moduloFiltroCtrl = new FormControl('');

  idSistemaModuloSelecionado: string | number | null = null;
  idModuloSelecionado: string | number | null = null;

  permissoesSelecionadas: Permissao[] = [];
  permissoesSelecionadasIds: number[] = [];
  permissoesSelecionadasIdsOriginais: number[] = [];

  selecoesModificadas = false;
  ignoreNextSelecionadasEvent = false;

  abrirArvorePermissao = false;

  dadosModuloBusca: FiltroModulos = { ...DEFAULT_MODULO };

  dadosSistemaPermissao: SistemaPermissao = {
    id_sistema: '',
    nome: '',
    descricao: '',
    id_pai: null
  };

  permissaoSistema: Permissao[] = [];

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
    this.buscarPermissoesGeral();

    this.moduloFiltroCtrl.valueChanges.subscribe((valor) => {
      this.filtrarModulos(valor || '');
    });

    this.sistemaFiltroCtrl.valueChanges.subscribe((valor) => {
      this.filtrarSistemas(valor || '');
    });

    this.permissaoNomeFiltroCtrl.valueChanges.subscribe((valor) => {
      this.filtrarPermissoesNome(valor || '');
    });
  }

  selecionarTipo(tipo: 'sistema' | 'modulo'): void {
    this.tipoSelecionado = tipo;
    this.modalAberto = false;

    this.idSistemaModuloSelecionado = null;
    this.idModuloSelecionado = null;

    this.modulo = [];
    this.modulosFiltrados = [];
    this.permissaoSistema = [];

    this.permissoesSelecionadas = [];
    this.permissoesSelecionadasIds = [];
    this.permissoesSelecionadasIdsOriginais = [];

    this.selecoesModificadas = false;
    this.abrirArvorePermissao = false;
  }

  voltarTelaPrincipal(): void {
    this.router.navigate(['/gerencial']);
  }

  abrirModalNovamente(): void {
    this.modalAberto = true;
    this.abrirArvorePermissao = false;
    this.tipoSelecionado = null;
    this.idSistemaModuloSelecionado = null;
    this.idModuloSelecionado = null;
    this.permissaoSistema = [];
    this.permissoesSelecionadas = [];
    this.limparFormulario();
  }

  voltarLista(): void {
    this.modoVinculo = false;
    this.abrirArvorePermissao = false;
    this.limparFormulario();
    this.buscarPermissoesGeral();
  }

  private buscarSistemas(): void {
    this.sistemaService.buscarSistemas({ ...DEFAULT_SISTEMA }).subscribe({
      next: (sistemas: BaseSistema[]) => {
        this.sistemas = sistemas;
        this.sistemasFiltrados = sistemas;
      },
      error: () => {
        this.alerta.toast('Erro ao buscar sistemas!', 'error');
      }
    });
  }

  buscarPermissoesGeral(): void {
    this.permissaoService.buscarPermissaoGeral().subscribe({
      next: (permissoes: Permissao[]) => {
        this.permissoes = permissoes;
        this.permissoesNomeFiltradas = permissoes;
      },
      error: () => {
        this.alerta.toast('Erro ao buscar permissões!', 'error');
      }
    });
  }

  buscaPermissaoSistema(): void {
    this.permissaoService.buscarPermissao().subscribe({
      next: (data: Permissao[]) => {
        this.permissaoSistema = data
          .filter((p: Permissao) => Number(p.id_sistema) === Number(this.idSistemaModuloSelecionado || p.id_sistema))
          .sort((a, b) => Number(a.id) - Number(b.id));
      },
      error: () => {
        this.alerta.toast('Erro ao buscar permissões do sistema!', 'error');
      }
    });
  }

  aoSelecionarSistemaModulo(): void {
    this.idModuloSelecionado = null;
    this.modulo = [];
    this.modulosFiltrados = [];
    this.permissaoSistema = [];

    this.moduloFiltroCtrl.setValue('');
    this.resetarPermissoesSelecionadas();

    if (!this.idSistemaModuloSelecionado) {
      return;
    }

    this.buscarModuloPorSistema();
    this.buscaPermissaoSistema();
  }

  private buscarModuloPorSistema(): void {
    const filtro: any = {
      ...DEFAULT_MODULO,
      id_sistema: this.idSistemaModuloSelecionado
    };

    this.moduloService.buscarModulos(filtro).subscribe({
      next: (data: Modulo[]) => {
        this.modulo = data;
        this.modulosFiltrados = data;
      },
      error: () => {
        this.alerta.toast('Erro ao buscar módulos do sistema!', 'error');
      }
    });
  }

  filtrarModulos(valor: string): void {
    if (!valor?.trim()) {
      this.modulosFiltrados = this.modulo;
      return;
    }

    const filtro = valor.toLowerCase().trim();

    this.modulosFiltrados = this.modulo.filter((modulo: Modulo) =>
      modulo.nome?.toLowerCase().includes(filtro)
    );
  }

  filtrarSistemas(valor: string): void {
    if (!valor?.trim()) {
      this.sistemasFiltrados = this.sistemas;
      return;
    }

    const filtro = valor.toLowerCase().trim();

    this.sistemasFiltrados = this.sistemas.filter((sistema: BaseSistema) =>
      sistema.nome?.toLowerCase().includes(filtro)
    );
  }

  filtrarPermissoesNome(valor: string): void {
    if (!valor?.trim()) {
      this.permissoesNomeFiltradas = this.permissoes;
      return;
    }

    const filtro = valor.toLowerCase().trim();

    this.permissoesNomeFiltradas = this.permissoes.filter((permissao: Permissao) =>
      permissao.nome?.toLowerCase().includes(filtro)
    );
  }

  redirecionaPermissao(): void {
    this.modoVinculo = true;
    this.abrirArvorePermissao = false;
    this.limparFormulario();
  }

  aoSelecionarModulo(): void {
    if (!this.idSistemaModuloSelecionado) {
      this.alerta.toast('Selecione um sistema primeiro!', 'warning');
      this.idModuloSelecionado = null;
      return;
    }

    if (!this.idModuloSelecionado) {
      return;
    }

    this.resetarPermissoesSelecionadas();
    this.ignoreNextSelecionadasEvent = true;

    this.permissaoService.buscaPermissaoModulos(this.idModuloSelecionado).subscribe({
      next: (data: PermissaoModulo[]) => {
        this.permissoesSelecionadasIds = data.map(item => item.id_permissao);

        this.permissoesSelecionadasIdsOriginais = [
          ...this.permissoesSelecionadasIds
        ].sort((a, b) => a - b);

        this.selecoesModificadas = false;
      },
      error: () => {
        this.alerta.toast('Erro ao buscar permissões do módulo!', 'error');
      }
    });
  }

  private resetarPermissoesSelecionadas(): void {
    this.permissoesSelecionadas = [];
    this.permissoesSelecionadasIds = [];
    this.permissoesSelecionadasIdsOriginais = [];
    this.selecoesModificadas = false;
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

    this.selecoesModificadas = !this.arraysEqual(
      this.permissoesSelecionadasIdsOriginais,
      selecionadasIds
    );
  }

  private arraysEqual(a: number[], b: number[]): boolean {
    if (a.length !== b.length) return false;

    return a.every((value, index) => value === b[index]);
  }

  salvarPermissaoModulo(): void {
    if (!this.idSistemaModuloSelecionado) {
      this.alerta.toast('Selecione um sistema!', 'warning');
      return;
    }

    if (!this.idModuloSelecionado) {
      this.alerta.toast('Selecione um módulo!', 'warning');
      return;
    }

    const permissaoIdsAtuais = this.permissoesSelecionadas.map(p => p.id);
    const permissaoIdsOriginais = this.permissoesSelecionadasIdsOriginais;

    const permissoesParaAdicionar = permissaoIdsAtuais.filter(
      id => !permissaoIdsOriginais.includes(id)
    );

    const permissoesParaRemover = permissaoIdsOriginais.filter(
      id => !permissaoIdsAtuais.includes(id)
    );

    const totalOperacoes = permissoesParaAdicionar.length + permissoesParaRemover.length;

    if (totalOperacoes === 0) {
      this.alerta.toast('Nenhuma alteração a salvar!', 'info');
      return;
    }

    this.executarOperacoesPermissao(
      permissoesParaAdicionar,
      permissoesParaRemover,
      totalOperacoes
    );
  }

  private executarOperacoesPermissao(
    permissoesParaAdicionar: number[],
    permissoesParaRemover: number[],
    totalOperacoes: number
  ): void {
    let operacoesCompletas = 0;
    let sucessos = 0;
    let erros = 0;

    const idModuloNum = Number(this.idModuloSelecionado);

    const verificarConclusao = () => {
      if (operacoesCompletas === totalOperacoes) {
        this.finalizarOperacoes(sucessos, erros);
      }
    };

    permissoesParaAdicionar.forEach(idPermissao => {
      this.permissaoService.adicionarPermissaoModulos({
        id_modulo: idModuloNum,
        id_permissao: idPermissao
      }).subscribe({
        next: () => {
          sucessos++;
          operacoesCompletas++;
          verificarConclusao();
        },
        error: () => {
          erros++;
          operacoesCompletas++;
          verificarConclusao();
        }
      });
    });

    permissoesParaRemover.forEach(idPermissao => {
      this.permissaoService.removerPermissaoModulos(idModuloNum, idPermissao).subscribe({
        next: () => {
          sucessos++;
          operacoesCompletas++;
          verificarConclusao();
        },
        error: () => {
          erros++;
          operacoesCompletas++;
          verificarConclusao();
        }
      });
    });
  }

  private finalizarOperacoes(sucessos: number, erros: number): void {
    if (erros === 0) {
      this.alerta.toast(`${sucessos} operação(ões) concluída(s) com sucesso!`, 'success');
      this.selecoesModificadas = false;
      this.aoSelecionarModulo();
    } else {
      this.alerta.toast(`${sucessos} sucesso(s), ${erros} erro(s)!`, 'warning');
    }
  }

  openArvorePermissao(): void {
    this.buscaPermissaoSistema();
    this.abrirArvorePermissao = true;
  }

  abrirCadastroPermissao(novaPermissao: SistemaPermissao): void {
    this.permissaoService.adicionarPermissao(novaPermissao).subscribe({
      next: () => {
        this.alerta.toast('Permissão filha salva com sucesso!', 'success');
        this.buscarPermissoesGeral();
        this.openArvorePermissao();
      },
      error: () => {
        this.alerta.toast('Erro ao salvar permissão filha!', 'error');
      }
    });
  }

  salvarPermissao(): void {
    if (!this.validarDadosPermissao()) return;

    this.permissaoService.adicionarPermissao(this.dadosSistemaPermissao).subscribe({
      next: () => {
        this.alerta.toast('Permissão salva com sucesso!', 'success');
        this.limparFormulario();
        this.buscarPermissoesGeral();
      },
      error: () => {
        this.alerta.toast('Erro ao salvar permissão!', 'error');
      }
    });
  }

  private validarDadosPermissao(): boolean {
    if (!this.dadosSistemaPermissao.id_sistema) {
      this.alerta.toast('Selecione um sistema!', 'warning');
      return false;
    }

    if (!this.dadosSistemaPermissao.nome?.trim()) {
      this.alerta.toast('Informe o nome da permissão!', 'warning');
      return false;
    }

    if (!this.dadosSistemaPermissao.descricao?.trim()) {
      this.alerta.toast('Informe a descrição da permissão!', 'warning');
      return false;
    }

    return true;
  }

  private limparFormulario(): void {
    this.dadosSistemaPermissao = {
      id_sistema: '',
      nome: '',
      descricao: '',
      id_pai: null
    };

    this.moduloFiltroCtrl.setValue('');
    this.sistemaFiltroCtrl.setValue('');
    this.permissaoNomeFiltroCtrl.setValue('');

    this.idSistemaModuloSelecionado = null;
    this.idModuloSelecionado = null;

    this.permissoesSelecionadas = [];
    this.permissoesSelecionadasIds = [];
    this.permissoesSelecionadasIdsOriginais = [];

    this.modulo = [];
    this.modulosFiltrados = [];
    this.permissaoSistema = [];

    this.sistemasFiltrados = this.sistemas;
    this.permissoesNomeFiltradas = this.permissoes;

    this.selecoesModificadas = false;
  }
}