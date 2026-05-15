import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-paginator',
  templateUrl: './paginator.component.html',
  styleUrls: ['./paginator.component.scss']
})
export class PaginatorComponent {

  @Input() paginaAtual: number = 1;
  @Input() totalItens: number = 0;
  @Input() itensPorPagina: number = 5;

  @Output() paginaChange = new EventEmitter<number>();

  totalPaginas(): number {
    return Math.ceil(this.totalItens / this.itensPorPagina);
  }

  proximaPagina(): void {

    if (this.paginaAtual < this.totalPaginas()) {
      this.paginaAtual++;
      this.paginaChange.emit(this.paginaAtual);
    }

  }

  paginaAnterior(): void {

    if (this.paginaAtual > 1) {
      this.paginaAtual--;
      this.paginaChange.emit(this.paginaAtual);
    }

  }

}