import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ContratosSemVinculo } from '../types/contratos-type';

/**
 * Serviço para gerenciar operações HTTP relacionadas a contratos.
 */
@Injectable({
  providedIn: 'root'
})
export class ContratosService {
  private readonly API_URL = 'https://api.pro4ce.tec.br/configura';

  constructor(private http: HttpClient) {}

  /**
   * Busca contratos sem vínculo cadastrado.
   */
  buscarModulos(): Observable<ContratosSemVinculo[]> {
    return this.http.get<ContratosSemVinculo[]>(
      `${this.API_URL}/rpc/buscar_todos_contratos_nao_cadastrados`
    );
  }

  /**
   * Busca informações de um contrato específico.
   */
  buscarInformacoesContrato(id: number): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/rpc/buscar_contrato_remoto`, { p_id: id });
  }

  /**
   * Salva dados de um contrato.
   */
  salvarDadosContratos(dados: any, idContrato: number | undefined): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/rpc/salvar_contrato`, {
      p_idcontrato: idContrato,
      p_dados: dados
    });
  }

  /**
   * Busca contratos por CNPJ.
   */
  buscarDadosContratosCnpj(cnpj: string): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/rpc/buscar_informacoes_contratos`, {
      p_cnpj: cnpj
    });
  }

  /**
   * Edita dados de um contrato.
   */
  editarDadosContrato(dados: any, idContrato: number): Observable<any> {
    return this.http.post(`${this.API_URL}/rpc/editar_contrato`, {
      p_idcontrato: idContrato,
      p_dados: dados
    });
  }
}
