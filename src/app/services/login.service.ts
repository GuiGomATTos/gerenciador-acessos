import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginType } from '../types/login-type';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  API_URL = 'https://api.pro4ce.tec.br/configura/rpc';

  constructor(private http: HttpClient) { }

  login(obj: LoginType) {
    return this.http.post(`${this.API_URL}/auth`, obj);
  }
  
}
