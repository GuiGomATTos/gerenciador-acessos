import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { QueryBuilderComponent } from 'src/componentes/alert/queryBuilder.component';
import { ContratosSemVinculo } from '../types/contratos-type';

@Injectable({
  providedIn: 'root'
})
export class ContratosService {
  API_URL = 'https://api.pro4ce.tec.br/configura';
  constructor(
    private http: HttpClient,
    private queryBuilder: QueryBuilderComponent
  ) { }


  buscarModulos(): Observable<ContratosSemVinculo[]> {
    return this.http.get<ContratosSemVinculo[]>(`${this.API_URL}/rpc/buscar_todos_contratos_nao_cadastrados`);
  }

  buscarInformacoesContrato(id: number): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/rpc/buscar_contrato`, { p_id: id });
  }


}
