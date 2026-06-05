import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { QueryBuilderComponent } from 'src/componentes/alert/queryBuilder.component';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {
  API_URL = 'https://api.pro4ce.tec.br/configura';
  constructor(private http: HttpClient,
    private queryBuilder: QueryBuilderComponent
  ) { }

  buscarClientes(cnpj:string){
    return this.http.post<any>(`${this.API_URL}/rpc/busca_clientes`, {p_cnpj: cnpj})
  }

}
