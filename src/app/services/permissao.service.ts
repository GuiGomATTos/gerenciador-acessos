import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Permissao, PermissaoModulo, SistemaPermissao } from '../types/permissao-type';

/**
 * Serviço para gerenciar operações HTTP relacionadas a permissões.
 * Responsável por CRUD de permissões gerais, permissões de sistemas e vínculos módulo-permissão.
 */
@Injectable({
  providedIn: 'root'
})
export class PermissaoService {
  private readonly API_URL = 'https://api.pro4ce.tec.br/configura';

  constructor(private http: HttpClient) {}

  /**
   * Busca permissões gerais, opcionalmente filtrando por nome.
   */
  buscarPermissaoGeral(nome?: string): Observable<Permissao[]> {
    let url = `${this.API_URL}/permissao_geral`;
    if (nome?.trim()) {
      url += `?nome=ilike.*${nome.trim()}*`;
    }
    return this.http.get<Permissao[]>(url);
  }

  /**
   * Busca todas as permissões de sistemas.
   */
  buscarPermissao(): Observable<Permissao[]> {
    return this.http.get<Permissao[]>(`${this.API_URL}/permissoes`);
  }

  /**
   * 
   * Cria uma nova permissão geral.
   */
  adicionarPermissaoGeral(nome: string): Observable<any> {
    return this.http.post(`${this.API_URL}/permissao_geral`, { nome });
  }

  /**
   * Cria uma nova permissão de sistema (com suporte a hierarquia).
   */
  adicionarPermissao(dados: SistemaPermissao): Observable<any> {
    return this.http.post(`${this.API_URL}/permissoes`, {
      id_sistema: dados.id_sistema,
      nome: dados.nome,
      descricao: dados.descricao,
      id_pai: dados.id_pai
    });
  }

  /**
   * Busca as permissões associadas a um módulo específico.
   */
  buscaPermissaoModulos(idModulo: string | number | null): Observable<PermissaoModulo[]> {
    let url = `${this.API_URL}/modulos_permissoes`;
    const valor = idModulo != null ? String(idModulo).trim() : '';
    if (valor) {
      url += `?id_modulo=eq.${valor}`;
    }
    return this.http.get<PermissaoModulo[]>(url);
  }

  /**
   * Cria um novo vínculo entre módulo e permissão.
   */
  adicionarPermissaoModulos(dados: PermissaoModulo): Observable<any> {
    return this.http.post(`${this.API_URL}/modulos_permissoes`, {
      id_permissao: dados.id_permissao,
      id_modulo: dados.id_modulo
    });
  }

  /**
   * Remove o vínculo entre módulo e permissão.
   */
  removerPermissaoModulos(id_modulo: number, id_permissao: number): Observable<any> {
    return this.http.delete(
      `${this.API_URL}/modulos_permissoes?id_modulo=eq.${id_modulo}&id_permissao=eq.${id_permissao}`
    );
  }
}
