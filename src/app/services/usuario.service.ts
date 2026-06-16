import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { QueryBuilderComponent } from 'src/componentes/alert/queryBuilder.component';
import { CadastrarUsuario, FiltroUsuarios, Usuarios } from '../types/usuario-type';

/**
 * Serviço para gerenciar operações HTTP relacionadas a usuários.
 */
@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private readonly API_URL = 'https://api.pro4ce.tec.br/configura';

  constructor(
    private http: HttpClient,
    private queryBuilder: QueryBuilderComponent
  ) {}

  /**
   * Busca usuários com filtros opcionais.
   */
  buscaUsuarios(filtro: FiltroUsuarios): Observable<Usuarios[]> {
    const query = this.queryBuilder.buildQuery(filtro, ['id']);
    const url = `${this.API_URL}/usuario${query}`;
    return this.http.get<Usuarios[]>(url);
  }

  /**
   * Exclui um usuário pelo ID.
   */
  excluirUsuario(id: string): Observable<any> {
    return this.http.delete<void>(`${this.API_URL}/usuario?id=eq.${id}`);
  }

  /**
   * Atualiza dados de um usuário.
   */
  editarUsuario(id: string, dados: Partial<Usuarios>): Observable<any> {
    return this.http.patch<void>(`${this.API_URL}/usuario?id=eq.${id}`, dados);
  }

  /**
   * Cria um novo usuário.
   */
  salvarUsuario(dados: CadastrarUsuario): Observable<any> {
    return this.http.post<void>(`${this.API_URL}/usuario`, dados);
  }
}
