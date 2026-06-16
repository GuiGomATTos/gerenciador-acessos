import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Permissao, PermissaoModulo } from '../types/permissao-type';
import { Observable } from 'rxjs';
import { SistemaPermissao } from '../types/permissao-type';

@Injectable({
  providedIn: 'root'
})
export class PermissaoService {
  API_URL = 'https://api.pro4ce.tec.br/configura';
  
  constructor(
    private http: HttpClient,
  ) { }

  buscarPermissaoGeral(nome?: string): Observable<Permissao[]> {
    let url = `${this.API_URL}/permissao_geral`;
    if (nome?.trim()) {
      url += `?nome=ilike.*${nome.trim()}*`;
    }
    return this.http.get<Permissao[]>(url);
  }

  buscarPermissao(): Observable<Permissao[]> {
    return this.http.get<Permissao[]>(`${this.API_URL}/permissoes`);
  }

  adicionarPermissaoGeral(nome:string){
    return this.http.post(`${this.API_URL}/permissao_geral`, {'nome':nome});
  }

  adicionarPermissao(dados:SistemaPermissao){
    return this.http.post(`${this.API_URL}/permissoes`, {'id_sistema': dados.id_sistema, 'nome': dados.nome, 'descricao': dados.descricao, 'id_pai': dados.id_pai });
  }

  buscaPermissaoModulos(idModulo: string | number | null){
      let url = `${this.API_URL}/modulos_permissoes`;
      const valor = idModulo != null ? String(idModulo).trim() : '';
      if (valor) {
        url += `?id_modulo=eq.${valor}`;
      }
      return this.http.get<PermissaoModulo[]>(url);
  }

  adicionarPermissaoModulos(dados:PermissaoModulo){
    return this.http.post(`${this.API_URL}/modulos_permissoes`,{'id_permissao': dados.id_permissao, 'id_modulo': dados.id_modulo});
  }

  removerPermissaoModulos(id_modulo: number, id_permissao: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/modulos_permissoes?id_modulo=eq.${id_modulo}&id_permissao=eq.${id_permissao}`);
  }
  
}
