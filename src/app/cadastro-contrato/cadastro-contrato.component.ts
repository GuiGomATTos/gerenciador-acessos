import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { ContratosService } from '../services/contratos.service';
import { ContratosSemVinculo, DadosContratoSelecionado, InformacoesContrato } from '../types/contratos-type';
import { ReplaySubject, Subject, takeUntil } from 'rxjs';
import { FormControl } from '@angular/forms';
import { ClientesCadastro } from '../types/clientes-type';
import { BaseSistema, DEFAULT_SISTEMA, FiltroSistema } from '../types/sistema-type';
import { SistemaService } from '../services/sistema.service';
import { Modulo } from '../types/modulos-type';
import { AlertComponent } from 'src/componentes/alert/alert.component';

@Component({
  selector: 'app-cadastro-contrato',
  templateUrl: './cadastro-contrato.component.html',
  styleUrls: ['./cadastro-contrato.component.scss']
})
export class CadastroContratoComponent implements OnInit, OnChanges, OnDestroy {

  @Input() dadosEdicao: DadosContratoSelecionado | null = null;
  @Input() modoEditar = false;

  contratoEdicao: DadosContratoSelecionado | null = null;

  contratosSemVinculo: ContratosSemVinculo[] = [];
  filteredContratos: ReplaySubject<ContratosSemVinculo[]> = new ReplaySubject<ContratosSemVinculo[]>(1);
  contratosFilterCtrl: FormControl = new FormControl();
  contratosCtrl: FormControl = new FormControl();
  protected _onDestroy = new Subject<void>();

  dadosEmpresa: ClientesCadastro | null = null;
  dadosContrato: InformacoesContrato | null = null;
  
  sistemasSelecionados: string[] = [];
  filtroSistema: FiltroSistema = { ...DEFAULT_SISTEMA };
  sistema: BaseSistema[] = [];
  sistemaCtrl: FormControl = new FormControl();

  modulos: Modulo[] = [];
  modulosSelecionados: string[] = [];

  podeSalvar: boolean = false;
  mostrarFormulario = false;

  constructor(
    private contrato: ContratosService,
    private sistemaService: SistemaService,
    private alerta: AlertComponent
  ) { }

  ngOnInit(): void {

    if (this.modoEditar && this.dadosEdicao) {
      this.carregarDadosEdicao();
      return;
    }

    this.contrato.buscarModulos().subscribe((dados: ContratosSemVinculo[]) => {
      this.contratosSemVinculo = dados;
      this.filteredContratos.next(this.contratosSemVinculo.slice());
    });

    this.contratosFilterCtrl.valueChanges
      .pipe(takeUntil(this._onDestroy))
      .subscribe(() => {
        this.filterContratos();
      });
  }

  ngOnChanges(changes: SimpleChanges): void {

    if (this.modoEditar && this.dadosEdicao) {
      this.carregarDadosEdicao();
    }
  }

  carregarDadosEdicao(): void {
    this.contratoEdicao = this.dadosEdicao;

    this.sistemasSelecionados = [];
    this.modulosSelecionados = [];
    this.modulos = [];
    this.podeSalvar = false;

    this.buscarSistemas(() => {
      this.preencherSistemasEdicao();
      this.buscarModulosDosSistemasSelecionados(true);
    });
  }

  preencherSistemasEdicao(): void {
    if (!this.contratoEdicao?.sistemas?.length) {
      return;
    }

    const nomesSistemasEdicao = this.contratoEdicao.sistemas.map(s =>
      this.normalizarTexto(s.nome)
    );

    this.sistemasSelecionados = this.sistema
      .filter(s => nomesSistemasEdicao.includes(this.normalizarTexto(s.nome)))
      .map(s => s.id!)
      .filter(id => !!id);

    this.sistemaCtrl.setValue(this.sistemasSelecionados);
  }

  preencherModulosEdicao(): void {
    if (!this.contratoEdicao?.modulos?.length) {
      return;
    }

    const nomesModulosEdicao = this.contratoEdicao.modulos.map(m =>
      this.normalizarTexto(m.modulo)
    );

    this.modulosSelecionados = this.modulos
      .filter(m => nomesModulosEdicao.includes(this.normalizarTexto(m.nome)))
      .map(m => m.id)
      .filter(id => !!id);

    this.podeSalvar = this.modulosSelecionados.length > 0;
  }

  normalizarTexto(valor: string | null | undefined): string {
    return (valor || '').trim().toLowerCase();
  }

  protected filterContratos(): void {
    if (!this.contratosSemVinculo) {
      return;
    }

    let search = this.contratosFilterCtrl.value;

    if (!search) {
      this.filteredContratos.next(this.contratosSemVinculo.slice());
      return;
    }

    search = search.toLowerCase();

    this.filteredContratos.next(
      this.contratosSemVinculo.filter(c =>
        c.nome_fantasia.toLowerCase().includes(search) ||
        c.cnpj.toLowerCase().includes(search)
      )
    );
  }

  buscarInformacoesContrato(id: number): void {
    this.contrato.buscarInformacoesContrato(id).subscribe((dados) => {
      this.dadosContrato = dados.contrato;
      this.dadosEmpresa = dados.empresa;
      this.buscarSistemas();
    });
  }

  buscarSistemas(callback?: () => void): void {
    this.sistemaService.buscarSistemas(this.filtroSistema).subscribe((sistemas: BaseSistema[] = []) => {
      this.sistema = sistemas;

      if (callback) {
        callback();
      }
    });
  }

  isSistemaSelecionado(id: string): boolean {
    return this.sistemasSelecionados.includes(id);
  }

  toggleSistema(id: string, checked: boolean): void {
    if (checked) {
      if (!this.sistemasSelecionados.includes(id)) {
        this.sistemasSelecionados.push(id);
      }
    } else {
      this.sistemasSelecionados = this.sistemasSelecionados.filter(x => x !== id);

      this.modulosSelecionados = this.modulosSelecionados.filter(idModulo => {
        const modulo = this.modulos.find(m => m.id === idModulo) as any;
        if (!modulo) {
          return false;
        }
        return !this.moduloPertenceAoSistema(modulo, id);
      });
    }

    this.sistemaCtrl.setValue(this.sistemasSelecionados);

    this.buscarModulosDosSistemasSelecionados();
  }

  moduloPertenceAoSistema(modulo: any, idSistema: string): boolean {
    return (
      modulo.id_sistema === idSistema ||
      modulo.sistema_id === idSistema ||
      modulo.idSistema === idSistema ||
      modulo.id_sistema?.toString() === idSistema ||
      modulo.sistema_id?.toString() === idSistema ||
      modulo.idSistema?.toString() === idSistema
    );
  }

  buscarModulosDosSistemasSelecionados(preencherEdicao: boolean = false): void {
    if (this.sistemasSelecionados.length === 0) {
      this.modulos = [];
      this.modulosSelecionados = [];
      this.podeSalvar = false;
      return;
    }

    this.sistemaService
      .buscarVariosModulosAPartirDeIds(this.sistemasSelecionados)
      .subscribe((modulosDisponiveis: Modulo[]) => {
        this.modulos = modulosDisponiveis;

        if (preencherEdicao) {
          this.preencherModulosEdicao();
        }

        this.podeSalvar = this.modulosSelecionados.length > 0;
      });
  }

  getSistemasSelecionadosObjetos(): BaseSistema[] {
    return this.sistema.filter(s =>
      s.id && this.sistemasSelecionados.includes(s.id)
    );
  }

  getModulosSelecionadosPorSistema(idSistema: string): number {
    const modulosSistema = this.getModulosPorSistema(idSistema);
    return modulosSistema.filter(m =>
      m.id && this.modulosSelecionados.includes(m.id)
    ).length;
  }

  getModulosPorSistema(idSistema: string): Modulo[] {
    return this.modulos.filter((m: any) =>
      this.moduloPertenceAoSistema(m, idSistema)
    );
  }

  isModuloSelecionado(id: string): boolean {
    return this.modulosSelecionados.includes(id);
  }

  toggleModulo(id: string, checked: boolean): void {
    if (checked) {
      if (!this.modulosSelecionados.includes(id)) {
        this.modulosSelecionados.push(id);
      }
    } else {
      this.modulosSelecionados = this.modulosSelecionados.filter(x => x !== id);
    }

    this.podeSalvar = this.modulosSelecionados.length > 0;
  }

  exibirFormularioConfigurarAcessos(status: boolean): void {
    this.mostrarFormulario = status;
    this.dadosEmpresa = null;
    this.sistema = [];
    this.modulos = [];
    this.podeSalvar = false;
  }

  salvarDadosContrato(): void {
    if (this.modoEditar) {
      this.salvarEdicaoContrato();
      return;
    }

    const json = {
      sistema: {
        id: this.sistemasSelecionados,
      },
      modulos: {
        id: this.modulosSelecionados,
      },
      cliente: {
        codigo: this.dadosEmpresa?.codigo,
      }
    };

    this.contrato.salvarDadosContratos(json, this.dadosContrato?.id).subscribe((data: any) => {
      this.alerta.success('Dados gravados com sucesso!', 'Sucesso').then((element) => {
        this.voltarTelaGerencial();
      });
    });
  }

  salvarEdicaoContrato(): void {
    if (!this.contratoEdicao) {
      return;
    }

    const json = {
      sistema: {
        id: this.sistemasSelecionados,
      },
      modulos: {
        id: this.modulosSelecionados,
      },
      cliente: {
        codigo: this.contratoEdicao.cliente,
      }
    };

    this.contrato.editarDadosContrato(json, this.contratoEdicao.id).subscribe((data: any) => {
      this.alerta.success('Dados editados com sucesso!', 'Sucesso').then((element) => {
        this.mostrarFormulario = false;
        this.voltarTelaGerencial();
      });
    });
  }

  ngOnDestroy(): void {
    this._onDestroy.next();
    this._onDestroy.complete();
  }

  voltarTelaGerencial() {
    window.location.href = '/gerencial';
  }

}