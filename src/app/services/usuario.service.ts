import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { QueryBuilderComponent } from 'src/componentes/alert/queryBuilder.component';
import { CadastrarUsuario, FiltroUsuarios, Usuarios } from '../types/usuario-type';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  API_URL = 'https://api.pro4ce.tec.br/configura';
  constructor(private http: HttpClient,
    private queryBuilder: QueryBuilderComponent
  ) { }

  buscaUsuarios(filtro: FiltroUsuarios): Observable<Usuarios[]> {
    const query = this.queryBuilder.buildQuery(filtro, ['id']);
    const url = `${this.API_URL}/usuario${query}`;
    return this.http.get<Usuarios[]>(url);
   }

  excluirUsuario(id: string): Observable<any> {
    return this.http.delete<void>(`${this.API_URL}/usuario?id=eq.${id}`);
  } 

  editarUsuario(id: string, dados: Partial<Usuarios>): Observable<any> {
    return this.http.patch<void>(`${this.API_URL}/usuario?id=eq.${id}`, dados);
  }

  salvarUsuario(dados: CadastrarUsuario): Observable<any> {
    return this.http.post<void>(`${this.API_URL}/usuario`, dados);
  }

}
