import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigContrato, ClientesNaoConfigurados } from '../types/configuracao-contrato-type';
import { Observable } from 'rxjs';
import { QueryBuilderComponent } from 'src/componentes/alert/queryBuilder.component';

@Injectable({
  providedIn: 'root'
})
export class ConfiguracaoContratoService {
  private readonly API_URL = 'https://api.pro4ce.tec.br/configura';

  constructor(private http: HttpClient,
              private queryBuilder: QueryBuilderComponent
  ) { }

  buscarContratosClienteNaoVinculados() {
    return this.http.get<ClientesNaoConfigurados[]>(`${this.API_URL}/rpc/contratos_cliente_nao_vinculados`);
  }

  salvarConfiguracaoContrato(dados: ConfigContrato) : Observable<any> {
    return this.http.post(`${this.API_URL}/configuracao_contrato`, dados);
  }

  editarConfiguracaoContrato(dados: ConfigContrato) : Observable<any> {
    return this.http.put(
      `${this.API_URL}/configuracao_contrato?id=eq.${dados.id}`,
      dados
    );
  }

  buscarConfiguracaoContrato(filtro: ConfigContrato): Observable<ConfigContrato[]> {
    const query = this.queryBuilder.buildQuery(filtro, ['id', 'usuario', 'contrato']);
    const url = `${this.API_URL}/configuracao_contrato${query}`;
    return this.http.get<ConfigContrato[]>(url);
  }

}
