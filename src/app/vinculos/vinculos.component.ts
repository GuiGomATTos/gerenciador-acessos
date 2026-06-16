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

/**
 * Componente responsável por gerenciar vínculos entre módulos/sistemas e permissões.
 * Permite selecionar um tipo de vínculo (sistema ou módulo) e gerenciar suas permissões.
 */
@Component({
  selector: 'app-vinculos',
  templateUrl: './vinculos.component.html',
  styleUrls: ['./vinculos.component.scss']
})
export class VinculosComponent implements OnInit {
  // Modal e seleção de tipo
  modalAberto = true;
  tipoSelecionado: 'sistema' | 'modulo' | null = null;
  modoVinculo = false;

  // Dados de sistemas e permissões
  sistemas: BaseSistema[] = [];
  permissoes: Permissao[] = [];

  // Dados de módulos
  modulo: Modulo[] = [];
  modulosFiltrados: Modulo[] = [];
  moduloFiltroCtrl = new FormControl('');
  idModuloSelecionado: string | number | null = null;

  // Controle de seleção e modificações de permissões
  permissoesSelecionadas: Permissao[] = [];
  permissoesSelecionadasIds: number[] = [];
  permissoesSelecionadasIdsOriginais: number[] = [];
  selecoesModificadas = false;
  ignoreNextSelecionadasEvent = false;

  // Controle de visualização da árvore
  abrirArvorePermissao = false;

  // Dados para busca e criação de permissões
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

  /**
   * Define o tipo de vínculo selecionado (sistema ou módulo).
   */
  selecionarTipo(tipo: 'sistema' | 'modulo'): void {
    this.tipoSelecionado = tipo;
    this.modalAberto = false;
    this.idModuloSelecionado = null;
    this.permissoesSelecionadas = [];

    if (tipo === 'modulo') {
      this.buscarModulo();
    }
  }

  voltarTelaPrincipal(): void {
    this.router.navigate(['/gerencial']);
  }

  /**
   * Reabre o modal de seleção de tipo de vínculo.
   */
  abrirModalNovamente(): void {
    this.modalAberto = true;
    this.abrirArvorePermissao = false;
    this.tipoSelecionado = null;
    this.idModuloSelecionado = null;
    this.permissoesSelecionadas = [];
    this.limparFormulario();
  }

  /**
   * Abre a árvore de permissões para criação de nova permissão.
   */
  abrirCadastroPermissaoUI(): void {
    this.abrirArvorePermissao = false;
    this.limparFormulario();
  }

  /**
   * Volta para a lista após operação.
   */
  voltarLista(): void {
    this.modoVinculo = false;
    this.abrirArvorePermissao = false;
    this.limparFormulario();
    this.buscarPermissoes();
  }

  /**
   * Busca todos os sistemas disponíveis.
   */
  private buscarSistemas(): void {
    this.sistemaService.buscarSistemas({ ...DEFAULT_SISTEMA }).subscribe({
      next: (sistemas: BaseSistema[]) => {
        this.sistemas = sistemas;
      },
      error: () => {
        this.alerta.toast('Erro ao buscar sistemas!', 'error');
      }
    });
  }

  /**
   * Busca todas as permissões disponíveis.
   */
  buscarPermissoes(): void {
    this.permissaoService.buscarPermissao().subscribe({
      next: (permissoes: Permissao[]) => {
        this.permissoes = permissoes;
      },
      error: () => {
        this.alerta.toast('Erro ao buscar permissões!', 'error');
      }
    });
  }

  /**
   * Busca todos os módulos disponíveis.
   */
  private buscarModulo(): void {
    this.moduloService.buscarModulos(this.dadosModuloBusca).subscribe({
      next: (data: Modulo[]) => {
        this.modulo = data;
        this.modulosFiltrados = data;
      },
      error: () => {
        this.alerta.toast('Erro ao buscar módulos!', 'error');
      }
    });
  }

  /**
   * Filtra módulos por nome.
   */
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

  /**
   * Abre a interface para vincular nova permissão ao sistema.
   */
  redirecionaPermissao(): void {
    this.modoVinculo = true;
    this.abrirArvorePermissao = false;
    this.limparFormulario();
  }

  /**
   * Ao selecionar um módulo, busca as permissões associadas a ele.
   */
  aoSelecionarModulo(): void {
    this.resetarPermissoesSelecionadas();
    this.ignoreNextSelecionadasEvent = true;

    this.permissaoService.buscaPermissaoModulos(this.idModuloSelecionado).subscribe({
      next: (data: PermissaoModulo[]) => {
        this.permissoesSelecionadasIds = data.map(item => item.id_permissao);
        this.permissoesSelecionadasIdsOriginais = [...this.permissoesSelecionadasIds].sort((a, b) => a - b);
        this.selecoesModificadas = false;
      },
      error: () => {
        this.alerta.toast('Erro ao buscar permissões do módulo!', 'error');
      }
    });
  }

  /**
   * Reseta o estado das permissões selecionadas.
   */
  private resetarPermissoesSelecionadas(): void {
    this.permissoesSelecionadas = [];
    this.permissoesSelecionadasIds = [];
    this.permissoesSelecionadasIdsOriginais = [];
    this.selecoesModificadas = false;
  }

  /**
   * Recebe as permissões selecionadas da árvore de permissões.
   * Detecta mudanças comparando com estado original.
   */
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
  }

  /**
   * Compara dois arrays de números para verificar igualdade.
   */
  private arraysEqual(a: number[], b: number[]): boolean {
    if (a.length !== b.length) return false;
    return a.every((value, index) => value === b[index]);
  }

  /**
   * Salva as modificações nas permissões do módulo.
   * Calcula diferenças e executa operações de add/remove conforme necessário.
   */
  salvarPermissaoModulo(): void {
    if (!this.idModuloSelecionado) {
      this.alerta.toast('Selecione um módulo!', 'warning');
      return;
    }

    const permissaoIdsAtuais = this.permissoesSelecionadas.map(p => p.id);
    const permissaoIdsOriginais = this.permissoesSelecionadasIdsOriginais;

    const permissoesParaAdicionar = permissaoIdsAtuais.filter(id => !permissaoIdsOriginais.includes(id));
    const permissoesParaRemover = permissaoIdsOriginais.filter(id => !permissaoIdsAtuais.includes(id));

    const totalOperacoes = permissoesParaAdicionar.length + permissoesParaRemover.length;
    if (totalOperacoes === 0) {
      this.alerta.toast('Nenhuma alteração a salvar!', 'info');
      return;
    }

    this.executarOperacoesPermissao(permissoesParaAdicionar, permissoesParaRemover, totalOperacoes);
  }

  /**
   * Executa operações de adição e remoção de permissões.
   */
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

  /**
   * Finaliza as operações e exibe mensagens de resultado.
   */
  private finalizarOperacoes(sucessos: number, erros: number): void {
    if (erros === 0) {
      this.alerta.toast(`${sucessos} operação(ões) concluída(s) com sucesso!`, 'success');
      this.limparFormulario();
      this.selecoesModificadas = false;
      this.aoSelecionarModulo();
    } else {
      this.alerta.toast(`${sucessos} sucesso(s), ${erros} erro(s)!`, 'warning');
    }
  }

  /**
   * Abre a árvore de permissões para visualização/seleção.
   */
  openArvorePermissao(): void {
    this.buscarPermissoes();
    this.abrirArvorePermissao = true;
  }

  /**
   * Cria uma nova permissão filha.
   */
  abrirCadastroPermissao(novaPermissao: SistemaPermissao): void {
    this.permissaoService.adicionarPermissao(novaPermissao).subscribe({
      next: () => {
        this.alerta.toast('Permissão filha salva com sucesso!', 'success');
        this.buscarPermissoes();
        this.abrirArvorePermissao = true;
      },
      error: () => {
        this.alerta.toast('Erro ao salvar permissão filha!', 'error');
      }
    });
  }

  /**
   * Salva uma nova permissão no sistema.
   */
  salvarPermissao(): void {
    if (!this.validarDadosPermissao()) return;

    this.permissaoService.adicionarPermissao(this.dadosSistemaPermissao).subscribe({
      next: () => {
        this.alerta.toast('Permissão salva com sucesso!', 'success');
        this.limparFormulario();
        this.buscarPermissoes();
      },
      error: () => {
        this.alerta.toast('Erro ao salvar permissão!', 'error');
      }
    });
  }

  /**
   * Valida os dados de permissão antes de salvar.
   */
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

  /**
   * Limpa todos os dados do formulário.
   */
  private limparFormulario(): void {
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