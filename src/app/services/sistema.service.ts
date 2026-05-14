import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { QueryBuilderComponent } from 'src/componentes/alert/queryBuilder.component';
import { FiltroSistemas, Sistemas } from '../types/sistema-type';

@Injectable({
  providedIn: 'root'
})
export class SistemaService {
 API_URL = 'https://api.pro4ce.tec.br/configura';
  constructor(private http: HttpClient,
    private queryBuilder: QueryBuilderComponent
  ) { }

  buscarSistemas(filtro: FiltroSistemas): Observable<Sistemas[]> {
    const query = this.queryBuilder.buildQuery(filtro, ['id']); 
    const url = `${this.API_URL}/sistemas${query}`;
    return this.http.get<Sistemas[]>(url);
  }
}
