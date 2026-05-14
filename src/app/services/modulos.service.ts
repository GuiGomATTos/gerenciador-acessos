import { Injectable } from '@angular/core';
import { CadastroModulo, FiltroModulos, Modulo } from '../types/modulos-type';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { QueryBuilderComponent } from 'src/componentes/alert/queryBuilder.component';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ModulosService {
  API_URL = 'https://api.pro4ce.tec.br/configura';
  constructor(private http: HttpClient,
    private queryBuilder: QueryBuilderComponent
  ) { }

  buscarModulos(filtro: FiltroModulos): Observable<Modulo[]> {
    const query = this.queryBuilder.buildQuery(filtro, ['id', 'id_sistema']); 
    const url = `${this.API_URL}/modulos${query}`;
    return this.http.get<Modulo[]>(url);
  }

  salvarModulo(modulo: CadastroModulo): Observable<Modulo> {
    return this.http.post<Modulo>(`${this.API_URL}/modulos`, modulo);
  }

  excluirModulo(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/modulos?id=eq.${id}`);
  }

  editarModulo(id: string, cadastro: CadastroModulo) {
    return this.http.put(`${environment.apiUrl}/configura/modulos?id=eq.${id}`, cadastro);
  }

}
