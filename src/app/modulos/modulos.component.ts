import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { FiltroModulos, Modulo } from '../types/modulos-type';
import { ModulosService } from '../services/modulos.service';

@Component({
  selector: 'app-modulos',
  templateUrl: './modulos.component.html',
  styleUrls: ['./modulos.component.scss']
})
export class ModulosComponent implements OnInit {

  filtro: FiltroModulos = {
    id: '',
    id_sistema: '',  
    nome: '',
    descricao: ''
  };

  displayedColumns: string[] = [
    'id',
    'id_sistema',
    'nome',
    'descricao',
    'acoes'
  ];

  dataSource = new MatTableDataSource<Modulo>([]);

  mostrarFormularioCadastrarModulo:boolean = false;

  constructor(
    private moduloService: ModulosService
  ) { }

  ngOnInit(): void {
  }

  limparFiltros(): void {
    this.filtro = {
      id: '',
      id_sistema:'',
      nome: '',
      descricao: ''
    };
  }

  excluir(modulo: Modulo): void {
    console.log('Excluir módulo:', modulo);
  }

  editar(modulo: Modulo): void {
    console.log('Editar módulo:', modulo);
  }

  buscarModulos(){
    this.moduloService.buscarModulos(this.filtro).subscribe((modulos : Modulo[]) => {
      console.log('Módulos encontrados:', modulos);
      this.dataSource.data = modulos;
    });
  }

  salvarModulo(){
    console.log('Salvar módulo:', this.filtro);
  }

}