import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { QueryBuilderComponent } from 'src/componentes/alert/queryBuilder.component';
import { BaseSistema, FiltroSistema } from '../types/sistema-type';

@Injectable({
  providedIn: 'root'
})
export class SistemaService {
  API_URL = 'https://api.pro4ce.tec.br/configura';
  constructor(private http: HttpClient,
              private queryBuilder: QueryBuilderComponent
  ) { }

  buscarSistemas(filtro: FiltroSistema): Observable<BaseSistema[]> {
    const query = this.queryBuilder.buildQuery(filtro, ['id']); 
    const url = `${this.API_URL}/sistemas${query}`;
    return this.http.get<BaseSistema[]>(url);
  }

  excluirSistema(id: string): Observable<any> {
    return this.http.delete<void>(`${this.API_URL}/sistemas?id=eq.${id}`);
  }

  editarSistema(id: string, dados: BaseSistema): Observable<any> {
    return this.http.put<void>(`${this.API_URL}/sistemas?id=eq.${id}`, dados);
  }

  salvarSistema(dados: BaseSistema): Observable<any> {
    return this.http.post<void>(`${this.API_URL}/sistemas`, dados);   
  }

  buscarVariosModulosAPartirDeIds(ids: string[]) {
    return this.http.post<any>(
      `${this.API_URL}/rpc/buscar_modulos_ids`,
      { p_ids: ids }
    );
  }

}
