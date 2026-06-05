import { Component, OnInit } from '@angular/core';
import { LoginType } from '../types/login-type';
import { LoginService } from '../services/login.service';
import { AlertComponent } from 'src/componentes/alert/alert.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  login: LoginType = {
    login: '',
    senha: ''
  };

  constructor(
    private loginService: LoginService,
    private alerta: AlertComponent,
    private router: Router
  ) { }

ngOnInit() {
  const token = sessionStorage.getItem('token');
  if (token) {
    const tokenExp = sessionStorage.getItem('token_exp');
    if (tokenExp && Number(tokenExp) > Date.now() / 1000) {
      this.router.navigate(['/gerencial']);
    } else {
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('token_exp');
      sessionStorage.removeItem('usuario');
    }
  }
} 

onLogin() {

  this.loginService.login(this.login).subscribe((response: any) => {
  
      sessionStorage.setItem('token', response);

      const decodedToken = this.decodeToken(response);
      if (decodedToken && decodedToken.exp) {
        sessionStorage.setItem('token_exp', decodedToken.exp.toString());
      }

      if (decodedToken && decodedToken.usuario) {
        sessionStorage.setItem('usuario', decodedToken.usuario.toString());
      }

      this.alerta.toast('Login realizado com sucesso!', 'success');
      this.router.navigate(['/gerencial']);
    },
    (error) => {
      this.alerta.error('Falha ao realizar login, usuário ou senha incorretos.');
      console.error('Login failed', error);
    }
  );
}

decodeToken(token: string): any {
  if (!token) return null;
  try {
    const payload = token.split('.')[1];
    return JSON.parse(atob(payload));
  } catch (e) {
    console.error('Erro ao decodificar token', e);
    return null;
  }
}


}
