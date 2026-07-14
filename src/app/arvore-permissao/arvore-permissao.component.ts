import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  SimpleChanges,
  OnInit
} from '@angular/core';

import { FormControl } from '@angular/forms';

import { Permissao, SistemaPermissao } from '../types/permissao-type';
import { AlertComponent } from 'src/componentes/alert/alert.component';

interface GrupoSistemaPermissao {
  id_sistema: number | string;
  permissoes: Permissao[];
}

@Component({
  selector: 'app-arvore-permissao',
  templateUrl: './arvore-permissao.component.html',
  styleUrls: ['./arvore-permissao.component.scss']
})
export class ArvorePermissaoComponent implements OnChanges, OnInit {

  @Input() permissoesBanco: Permissao[] = [];
  @Input() mostrarCheckbox = false;
  @Input() mostrarBotaoAdd = false;
  @Input() selectedPermissionIds: number[] = [];

  @Output() cadastrarFilhoEvent = new EventEmitter<SistemaPermissao>();
  @Output() selecionadasEvent = new EventEmitter<Permissao[]>();

  permissoes: Permissao[] = [];
  permissoesPorSistema: GrupoSistemaPermissao[] = [];
  permissoesSelecionadas: Permissao[] = [];

  permissaoNomeFiltroCtrl = new FormControl('');
  permissoesNomeFiltradas: Permissao[] = [];

  private parentMap: Map<number, Permissao> = new Map();
  private nodeMap: Map<number, Permissao> = new Map();

  constructor(
    private alerta: AlertComponent
  ) {}

  ngOnInit(): void {
    this.permissaoNomeFiltroCtrl.valueChanges.subscribe((valor) => {
      this.filtrarPermissoesNome(valor || '');
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['permissoesBanco']) {
      this.montarArvore();
      this.agruparPorSistema();
      this.permissoesNomeFiltradas = [...this.permissoesBanco].sort((a, b) => Number(a.id) - Number(b.id));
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

  private montarArvore(): void {
    this.parentMap.clear();
    this.nodeMap.clear();

    const map = new Map<number, Permissao>();

    const permissoesClone: Permissao[] = this.permissoesBanco
      .map((item: Permissao) => ({
        ...item,
        filhos: [],
        aberto: item.aberto || false,
        cadastrandoFilho: false,
        novoNome: '',
        novaDescricao: ''
      }))
      .sort((a, b) => Number(a.id) - Number(b.id));

    permissoesClone.forEach((item: Permissao) => {
      map.set(Number(item.id), item);
    });

    const raiz: Permissao[] = [];

    permissoesClone.forEach((item: Permissao) => {
      const idPai = item.id_pai ? Number(item.id_pai) : null;

      if (idPai === null) {
        raiz.push(item);
        return;
      }

      const pai = map.get(idPai);

      if (pai) {
        pai.filhos = pai.filhos || [];
        pai.filhos.push(item);
        this.parentMap.set(Number(item.id), pai);
      } else {
        raiz.push(item);
      }
    });

    this.ordenarFilhos(raiz);

    this.nodeMap = map;
    this.permissoes = raiz;
  }

  private ordenarFilhos(permissoes: Permissao[]): void {
    permissoes.sort((a, b) => Number(a.id) - Number(b.id));

    permissoes.forEach((permissao: Permissao) => {
      if (permissao.filhos?.length) {
        this.ordenarFilhos(permissao.filhos);
      }
    });
  }

  private agruparPorSistema(): void {
    const grupos = new Map<number | string, Permissao[]>();

    this.permissoes.forEach((permissao: Permissao) => {
      const idSistema = permissao.id_sistema || 'Sem sistema';

      if (!grupos.has(idSistema)) {
        grupos.set(idSistema, []);
      }

      grupos.get(idSistema)?.push(permissao);
    });

    this.permissoesPorSistema = Array.from(grupos.entries())
      .map(([id_sistema, permissoes]) => ({
        id_sistema,
        permissoes
      }))
      .sort((a, b) => Number(a.id_sistema) - Number(b.id_sistema));
  }

  contarPermissoes(permissoes: Permissao[]): number {
    let total = 0;

    permissoes.forEach((permissao: Permissao) => {
      total++;

      if (permissao.filhos?.length) {
        total += this.contarPermissoes(permissao.filhos);
      }
    });

    return total;
  }

  filtrarPermissoesNome(valor: string): void {
    if (!valor?.trim()) {
      this.permissoesNomeFiltradas = [...this.permissoesBanco].sort((a, b) => Number(a.id) - Number(b.id));
      return;
    }

    const filtro = valor.toLowerCase().trim();

    this.permissoesNomeFiltradas = this.permissoesBanco
      .filter((permissao: Permissao) =>
        permissao.nome?.toLowerCase().includes(filtro)
      )
      .sort((a, b) => Number(a.id) - Number(b.id));
  }

  selecionarNomeFilho(permissaoPai: Permissao, permissaoSelecionada: Permissao): void {
    permissaoPai.novoNome = permissaoSelecionada.nome;
    permissaoPai.novaDescricao = permissaoSelecionada.descricao || '';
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
      this.removerSelecionada(permissao);
      this.desmarcarFilhos(permissao);
    }

    this.selecionadasEvent.emit(this.permissoesSelecionadas);
  }

  private adicionarSelecionada(permissao: Permissao): void {
    const existe = this.permissoesSelecionadas.some(p => p.id === permissao.id);

    if (!existe) {
      this.permissoesSelecionadas.push(permissao);
    }
  }

  private removerSelecionada(permissao: Permissao): void {
    this.permissoesSelecionadas = this.permissoesSelecionadas.filter(
      p => p.id !== permissao.id
    );
  }

  private marcarPais(permissao: Permissao): void {
    let pai = this.parentMap.get(Number(permissao.id));

    while (pai) {
      this.adicionarSelecionada(pai);
      pai = this.parentMap.get(Number(pai.id));
    }
  }

  private desmarcarFilhos(permissao: Permissao): void {
    if (permissao.filhos?.length) {
      permissao.filhos.forEach(filho => {
        this.removerSelecionada(filho);
        this.desmarcarFilhos(filho);
      });
    }
  }

  isSelecionada(permissao: Permissao): boolean {
    return this.permissoesSelecionadas.some(p => p.id === permissao.id);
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

    this.permissaoNomeFiltroCtrl.setValue('');
    this.permissoesNomeFiltradas = [...this.permissoesBanco].sort((a, b) => Number(a.id) - Number(b.id));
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