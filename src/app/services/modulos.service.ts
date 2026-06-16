import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CadastroModulo, FiltroModulos, Modulo } from '../types/modulos-type';
import { QueryBuilderComponent } from 'src/componentes/alert/queryBuilder.component';

/**
 * Serviço para gerenciar operações HTTP relacionadas a módulos.
 */
@Injectable({
  providedIn: 'root'
})
export class ModulosService {
  private readonly API_URL = 'https://api.pro4ce.tec.br/configura';

  constructor(
    private http: HttpClient,
    private queryBuilder: QueryBuilderComponent
  ) {}

  /**
   * Busca módulos com filtros opcionais.
   */
  buscarModulos(filtro: FiltroModulos): Observable<Modulo[]> {
    const query = this.queryBuilder.buildQuery(filtro, ['id', 'id_sistema']);
    const url = `${this.API_URL}/modulos${query}`;
    return this.http.get<Modulo[]>(url);
  }

  /**
   * Cria um novo módulo.
   */
  salvarModulo(modulo: CadastroModulo): Observable<Modulo> {
    return this.http.post<Modulo>(`${this.API_URL}/modulos`, modulo);
  }

  /**
   * Exclui um módulo pelo ID.
   */
  excluirModulo(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/modulos?id=eq.${id}`);
  }

  /**
   * Atualiza um módulo existente.
   */
  editarModulo(id: string, cadastro: CadastroModulo): Observable<any> {
    return this.http.put(`${this.API_URL}/modulos?id=eq.${id}`, cadastro);
  }
}
