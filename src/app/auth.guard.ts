import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
  const token = sessionStorage.getItem('token');
  const exp = sessionStorage.getItem('token_exp');

  if (token && exp) {
    const now = Math.floor(Date.now() / 1000);
    if (now < +exp) {
      console.log('Token válido, acesso permitido');
      return true; // apenas libera a rota
    } else {
      console.log('Token expirado, redirecionando para login');
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('token_exp');
      this.router.navigate(['/login']);
      return false;
    }
  }

  console.log('Nenhum token encontrado, redirecionando para login');
  this.router.navigate(['/login']);
  return false;
}

}
