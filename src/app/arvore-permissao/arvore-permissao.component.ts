import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  SimpleChanges
} from '@angular/core';

import { Permissao, SistemaPermissao } from '../types/permissao-type';
import { AlertComponent } from 'src/componentes/alert/alert.component';

/**
 * Componente que exibe uma árvore hierárquica de permissões.
 * Suporta seleção com checkboxes, expansão de nós, e criação de permissões filhas.
 */
@Component({
  selector: 'app-arvore-permissao',
  templateUrl: './arvore-permissao.component.html',
  styleUrls: ['./arvore-permissao.component.scss']
})
export class ArvorePermissaoComponent implements OnChanges {
  // Entrada de dados
  @Input() permissoesBanco: Permissao[] = [];
  @Input() mostrarCheckbox = false;
  @Input() mostrarBotaoAdd = false;
  @Input() selectedPermissionIds: number[] = [];

  // Eventos de saída
  @Output() cadastrarFilhoEvent = new EventEmitter<SistemaPermissao>();
  @Output() selecionadasEvent = new EventEmitter<Permissao[]>();

  // Dados da árvore
  permissoes: Permissao[] = [];
  permissoesSelecionadas: Permissao[] = [];

  // Mapas para otimização de performance (O(1) lookup)
  private parentMap: Map<number, Permissao> = new Map();
  private nodeMap: Map<number, Permissao> = new Map();

  constructor(
    private alerta: AlertComponent
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['permissoesBanco']) {
      this.montarArvore();
      this.inicializarSelecao();
    }

    if (changes['selectedPermissionIds']) {
      this.inicializarSelecao();
    }

    if (changes['mostrarCheckbox'] && !this.mostrarCheckbox) {
      this.permissoesSelecionadas = [];
      this.selecionadasEvent.emit([]);
    }
  }

  /**
   * Monta a estrutura hierárquica da árvore a partir dos dados do banco.
   * Popula os mapas de pais e nós para otimização de performance.
   */
  private montarArvore(): void {
    const map = new Map<number, Permissao>();

    const permissoesClone: Permissao[] = this.permissoesBanco.map((item: Permissao) => ({
      ...item,
      filhos: [],
      aberto: item.aberto || false,
      cadastrandoFilho: false,
      novoNome: '',
      novaDescricao: ''
    }));

    permissoesClone.forEach((item: Permissao) => {
      map.set(Number(item.id), item);
    });

    const raiz: Permissao[] = [];

    permissoesClone.forEach((item: Permissao) => {
      if (item.id_pai) {
        const pai = map.get(Number(item.id_pai));

        if (pai) {
          if (!pai.filhos) {
            pai.filhos = [];
          }

          pai.filhos.push(item);
          this.parentMap.set(Number(item.id), pai);
        } else {
          raiz.push(item);
        }
      } else {
        raiz.push(item);
      }
    });

    this.nodeMap = map;
    this.permissoes = raiz;
  }

  /**
   * Alterna o estado de abertura/fechamento de um nó.
   */
  toggleAbrir(permissao: Permissao): void {
    if (permissao.filhos?.length) {
      permissao.aberto = !permissao.aberto;
    }
  }

  /**
   * Manipula a seleção/deseleção de uma permissão via checkbox.
   * Se marcada: adiciona a permissão e marca pais recursivamente.
   * Se desmarcada: remove a permissão e todos os filhos recursivamente.
   */
  selecionarPermissao(permissao: Permissao, checked: boolean): void {
    if (checked) {
      this.adicionarSelecionada(permissao);
      this.marcarPais(permissao);
    } else {
      this.removerSelecionada(permissao);
      this.desmarcarFilhos(permissao);
    }

    this.selecionadasEvent.emit(this.permissoesSelecionadas);
  }

  /**
   * Adiciona uma permissão à lista de selecionadas se não existir.
   */
  private adicionarSelecionada(permissao: Permissao): void {
    const existe = this.permissoesSelecionadas.some(p => p.id === permissao.id);

    if (!existe) {
      this.permissoesSelecionadas.push(permissao);
    }
  }

  /**
   * Remove uma permissão da lista de selecionadas.
   */
  private removerSelecionada(permissao: Permissao): void {
    this.permissoesSelecionadas = this.permissoesSelecionadas.filter(p => p.id !== permissao.id);
  }

  /**
   * Marca recursivamente todos os pais de uma permissão.
   */
  private marcarPais(permissao: Permissao): void {
    let pai = this.parentMap.get(Number(permissao.id));

    while (pai) {
      this.adicionarSelecionada(pai);
      pai = this.parentMap.get(Number(pai.id));
    }
  }

  /**
   * Remove recursivamente todos os filhos de uma permissão.
   */
  private desmarcarFilhos(permissao: Permissao): void {
    if (permissao.filhos && permissao.filhos.length > 0) {
      permissao.filhos.forEach(filho => {
        this.removerSelecionada(filho);
        this.desmarcarFilhos(filho);
      });
    }
  }

  /**
   * Verifica se uma permissão está selecionada.
   */
  isSelecionada(permissao: Permissao): boolean {
    return this.permissoesSelecionadas.some(p => p.id === permissao.id);
  }

  /**
   * Inicializa a seleção baseado nos IDs fornecidos via input.
   */
  private inicializarSelecao(): void {
    this.permissoesSelecionadas = [];

    if (!this.selectedPermissionIds?.length) {
      this.selecionadasEvent.emit([]);
      return;
    }

    this.selectedPermissionIds.forEach(id => {
      const permissao = this.nodeMap.get(Number(id));
      if (permissao) {
        this.adicionarSelecionada(permissao);
        this.marcarPais(permissao);
      }
    });

    this.selecionadasEvent.emit(this.permissoesSelecionadas);
  }

  /**
   * Abre o input para cadastro de permissão filha.
   */
  abrirInputFilho(permissao: Permissao): void {
    permissao.cadastrandoFilho = true;
    permissao.aberto = true;
    permissao.novoNome = '';
    permissao.novaDescricao = '';
  }

  /**
   * Cancela o cadastro de permissão filha.
   */
  cancelarCadastroFilho(permissao: Permissao): void {
    permissao.cadastrandoFilho = false;
    permissao.novoNome = '';
    permissao.novaDescricao = '';
  }

  /**
   * Salva uma nova permissão filha.
   */
  salvarFilho(permissaoPai: Permissao): void {
    if (!permissaoPai.novoNome?.trim()) {
      this.alerta.toast('Informe o nome da permissão filha.', 'warning');
      return;
    }

    const novaPermissao: SistemaPermissao = {
      id_sistema: permissaoPai.id_sistema,
      nome: permissaoPai.novoNome.trim(),
      descricao: permissaoPai.novaDescricao?.trim() || '',
      id_pai: permissaoPai.id
    };

    this.cadastrarFilhoEvent.emit(novaPermissao);

    permissaoPai.cadastrandoFilho = false;
    permissaoPai.novoNome = '';
    permissaoPai.novaDescricao = '';
  }
}