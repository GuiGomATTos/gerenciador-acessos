import { Component, OnInit } from '@angular/core';
import { DEFAULT_FILTRO_CLIENTES, FiltroClientes, Clientes, ClientesCadastro } from '../types/clientes-type';
import { ReplaySubject, Subject, takeUntil} from 'rxjs';
import { FormControl } from '@angular/forms';
import { ContratosService } from '../services/contratos.service';
import { ContratosSemVinculo, InformacoesContrato } from '../types/contratos-type';
import { SistemaService } from '../services/sistema.service';
import { BaseSistema, DEFAULT_SISTEMA, FiltroSistema } from '../types/sistema-type';
import { BaseModulo, Modulo } from '../types/modulos-type';

@Component({
  selector: 'app-tela-gerencial',
  templateUrl: './tela-gerencial.component.html',
  styleUrls: ['./tela-gerencial.component.scss']
})
export class TelaGerencialComponent implements OnInit {

  filtro!: FiltroClientes;
  mostrarFormulario = false;
  modoEditar = false;
  dadosEdicao: Clientes | null = null;
  contratosSemVinculo: ContratosSemVinculo[] =[];
  filteredContratos: ReplaySubject<ContratosSemVinculo[]> = new ReplaySubject<ContratosSemVinculo[]>(1);
  contratosFilterCtrl: FormControl = new FormControl();
  contratosCtrl: FormControl = new FormControl();
  dadosEmpresa: ClientesCadastro | null = null;
  dadosContrato: InformacoesContrato | null = null;

  filtroSistema: FiltroSistema = {...DEFAULT_SISTEMA};
  sistema: BaseSistema[]= [];
  filteredSistemas: ReplaySubject<BaseSistema[]> = new ReplaySubject<BaseSistema[]>(1);
  sistemasFilterCtrl: FormControl = new FormControl();
  sistemaCtrl: FormControl = new FormControl();
  sistemaSelecionado: BaseSistema[] = [];

  modulos: Modulo[] = [];
  filteredModulos: ReplaySubject<Modulo[]> = new ReplaySubject<Modulo[]>(1);
  modulosFilterCtrl: FormControl = new FormControl();
  modulosCtrl: FormControl = new FormControl();
  modulosSelecionados: Modulo[]=[];

  podeSalvar:boolean = false;

  protected _onDestroy = new Subject<void>();

  constructor(
    private contrato : ContratosService,
    private sistemaService: SistemaService
  ) { }

ngOnInit(): void {
  this.filtro = { ...DEFAULT_FILTRO_CLIENTES };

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


  protected filterContratos() {
    if (!this.contratosSemVinculo) {
      return;
    }
    let search = this.contratosFilterCtrl.value;
    if (!search) {
      this.filteredContratos.next(this.contratosSemVinculo.slice());
      return;
    } else {
      search = search.toLowerCase();
    }
    this.filteredContratos.next(
      this.contratosSemVinculo.filter(c => c.nome_fantasia.toLowerCase().indexOf(search) > -1 || c.cnpj.toLowerCase().indexOf(search) > -1)
    );
  }

  
  buscarInformacoesContrato(id:number) {
    console.log('ID do contrato selecionado:', id);
      this.contrato.buscarInformacoesContrato(id).subscribe((dados) => {
        this.dadosContrato = dados.contrato;
        this.dadosEmpresa = dados.empresa;
        this.buscarSistemas();
      });
  }

  buscarSistemas(){
    this.sistemaService.buscarSistemas(this.filtroSistema).subscribe(  
      (sistemas: BaseSistema[] = []) => {
        this.sistema = sistemas;
        this.filteredSistemas.next(this.sistema.slice());
        this.sistemasFilterCtrl.valueChanges
          .pipe(takeUntil(this._onDestroy))
          .subscribe(() => {
            this.filterSistemas();
          });
       
          console.log(this.sistema)
      }
    );
  }

  filterSistemas(){
    let search = this.sistemasFilterCtrl.value;
    if (!search) {
      this.filteredSistemas.next(this.sistema.slice());
      return;
    } else {
      search = search.toLowerCase();
    }
    this.filteredSistemas.next(
      this.sistema.filter(s => s.descricao.toLowerCase().indexOf(search) > -1 || s.nome.toLowerCase().indexOf(search) > -1)
    );
  }

  salvar() {
    console.log('Dados da empresa:', this.filtro);
  }
  
  limparFiltros() {
    this.filtro = { ...DEFAULT_FILTRO_CLIENTES };
  }

  exibirFormularioConfigurarAcessos(status: boolean) {
    this.mostrarFormulario = status;
  }

  onSistemaSelecionado(event:any){
    const idsSelecionados = event.value;
    this.sistemaSelecionado = idsSelecionados; 
    console.log('IDs selecionados:', idsSelecionados);
    this.sistemaService.buscarVariosModulosAPartirDeIds(idsSelecionados).subscribe((modulosDisponiveis:Modulo[])=>{
      this.modulos = modulosDisponiveis;
      this.filteredModulos.next(this.modulos.slice());
      this.modulosFilterCtrl.valueChanges
        .pipe(takeUntil(this._onDestroy))
        .subscribe(() => {
          this.filterModulos();
        });
       
    })

  }

  filterModulos(){
    let search = this.modulosFilterCtrl.value;
    if (!search) {
      this.filteredModulos.next(this.modulos.slice());
      return;
    } else {
      search = search.toLowerCase();
    }
    this.filteredModulos.next(
      this.modulos.filter(m => m.descricao.toLowerCase().indexOf(search) > -1 || m.nome.toLowerCase().indexOf(search) > -1)
    );
  }

  onModulosSelecionado(event:any){
    this.modulosSelecionados = event.value
    if(event.value > 0){
      this.podeSalvar = true
    }
  }

  salvarDadosContrato(){
    console.log('cr',this.dadosEmpresa);
    console.log('si',this.modulosSelecionados);
    let json = {
      sistema: {
        id: this.sistemaSelecionado,
        id_contrato: this.dadosContrato?.id
      },
      modulos: {
        id:this.modulosSelecionados,
        id_contrato: this.dadosContrato?.id
      },
      cliente: {
        codigo: this.dadosEmpresa?.codigo,
        numero_contrato: this.dadosContrato?.id,
      }
    }

    console.log(json)

  }

}

