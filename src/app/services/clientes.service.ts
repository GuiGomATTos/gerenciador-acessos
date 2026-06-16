import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

/**
 * Serviço para operações relacionadas a clientes.
 */
@Injectable({
  providedIn: 'root'
})
export class ClientesService {
  private readonly API_URL = 'https://api.pro4ce.tec.br/configura';

  constructor(private http: HttpClient) {}

  /**
   * Busca clientes por CNPJ.
   */
  buscarClientes(cnpj: string): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/rpc/busca_clientes`, { p_cnpj: cnpj });
  }
}
