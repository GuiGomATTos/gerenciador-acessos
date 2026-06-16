import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { LoginType } from '../types/login-type';

/**
 * Serviço para autenticação de usuários.
 */
@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private readonly API_URL = 'https://api.pro4ce.tec.br/configura/rpc';

  constructor(private http: HttpClient) {}

  /**
   * Realiza login com as credenciais fornecidas.
   */
  login(obj: LoginType): Observable<any> {
    return this.http.post(`${this.API_URL}/auth`, obj);
  }
}
