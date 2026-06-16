import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { QueryBuilderComponent } from 'src/componentes/alert/queryBuilder.component';
import { BaseSistema, FiltroSistema } from '../types/sistema-type';

/**
 * Serviço para gerenciar operações HTTP relacionadas a sistemas.
 */
@Injectable({
  providedIn: 'root'
})
export class SistemaService {
  private readonly API_URL = 'https://api.pro4ce.tec.br/configura';

  constructor(
    private http: HttpClient,
    private queryBuilder: QueryBuilderComponent
  ) {}

  /**
   * Busca sistemas com filtros opcionais.
   */
  buscarSistemas(filtro: FiltroSistema): Observable<BaseSistema[]> {
    const query = this.queryBuilder.buildQuery(filtro, ['id']);
    const url = `${this.API_URL}/sistemas${query}`;
    return this.http.get<BaseSistema[]>(url);
  }

  /**
   * Exclui um sistema pelo ID.
   */
  excluirSistema(id: string): Observable<any> {
    return this.http.delete<void>(`${this.API_URL}/sistemas?id=eq.${id}`);
  }

  /**
   * Atualiza um sistema existente.
   */
  editarSistema(id: string, dados: BaseSistema): Observable<any> {
    return this.http.put<void>(`${this.API_URL}/sistemas?id=eq.${id}`, dados);
  }

  /**
   * Cria um novo sistema.
   */
  salvarSistema(dados: BaseSistema): Observable<any> {
    return this.http.post<void>(`${this.API_URL}/sistemas`, dados);
  }

  /**
   * Busca múltiplos módulos a partir de uma lista de IDs.
   */
  buscarVariosModulosAPartirDeIds(ids: string[]): Observable<any> {
    return this.http.post<any>(
      `${this.API_URL}/rpc/buscar_modulos_ids`,
      { p_ids: ids }
    );
  }
}
