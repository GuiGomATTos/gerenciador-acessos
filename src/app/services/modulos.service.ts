import { Injectable } from '@angular/core';
import { FiltroModulos, Modulo } from '../types/modulos-type';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { QueryBuilderComponent } from 'src/componentes/alert/queryBuilder.component';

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
}
