import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = sessionStorage.getItem('token');
    const exp = sessionStorage.getItem('token_exp');
    const usuario = sessionStorage.getItem('usuario');

    if (token && exp && usuario === 'admin') {
      const now = Math.floor(Date.now() / 1000);
      if (now < +exp) {
        console.log('Admin autenticado, acesso permitido');
        return true;
      }
    }
    this.router.navigate(['/gerencial']);
    return false;
  }
}
