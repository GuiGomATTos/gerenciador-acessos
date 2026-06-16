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

@Component({
  selector: 'app-arvore-permissao',
  templateUrl: './arvore-permissao.component.html',
  styleUrls: ['./arvore-permissao.component.scss']
})
export class ArvorePermissaoComponent implements OnChanges {

  @Input() permissoesBanco: Permissao[] = [];
  @Input() mostrarCheckbox = false;
  @Input() mostrarBotaoAdd = false;
  @Input() selectedPermissionIds: number[] = [];

  @Output() cadastrarFilhoEvent = new EventEmitter<SistemaPermissao>();
  @Output() selecionadasEvent = new EventEmitter<Permissao[]>();

  permissoes: Permissao[] = [];
  permissoesSelecionadas: Permissao[] = [];
  private parentMap: Map<number, Permissao> = new Map<number, Permissao>();
  private nodeMap: Map<number, Permissao> = new Map<number, Permissao>();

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

  montarArvore(): void {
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

  toggleAbrir(permissao: Permissao): void {
    if (permissao.filhos?.length) {
      permissao.aberto = !permissao.aberto;
    }
  }

  selecionarPermissao(permissao: Permissao, checked: boolean): void {
    if (checked) {
      this.adicionarSelecionada(permissao);
      this.marcarPais(permissao);
    } else {
      this.permissoesSelecionadas = this.permissoesSelecionadas.filter(
        p => p.id !== permissao.id
      );
      // Remover todos os filhos quando o pai é desmarcado
      this.desmarcarFilhos(permissao);
    }

    this.selecionadasEvent.emit(this.permissoesSelecionadas);
  }

  private adicionarSelecionada(permissao: Permissao): void {
    const existe = this.permissoesSelecionadas.some(
      p => p.id === permissao.id
    );

    if (!existe) {
      this.permissoesSelecionadas.push(permissao);
    }
  }

  private marcarPais(permissao: Permissao): void {
    let pai = this.parentMap.get(Number(permissao.id));

    while (pai) {
      this.adicionarSelecionada(pai);
      pai = this.parentMap.get(Number(pai.id));
    }
  }

  private desmarcarFilhos(permissao: Permissao): void {
    if (permissao.filhos && permissao.filhos.length > 0) {
      permissao.filhos.forEach(filho => {
        this.permissoesSelecionadas = this.permissoesSelecionadas.filter(
          p => p.id !== filho.id
        );
        this.desmarcarFilhos(filho);
      });
    }
  }

  isSelecionada(permissao: Permissao): boolean {
    return this.permissoesSelecionadas.some(
      p => p.id === permissao.id
    );
  }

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

  abrirInputFilho(permissao: Permissao): void {
    permissao.cadastrandoFilho = true;
    permissao.aberto = true;
    permissao.novoNome = '';
    permissao.novaDescricao = '';
  }

  cancelarCadastroFilho(permissao: Permissao): void {
    permissao.cadastrandoFilho = false;
    permissao.novoNome = '';
    permissao.novaDescricao = '';
  }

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