import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { TelaGerencialComponent } from './tela-gerencial/tela-gerencial.component';
import { AuthGuard } from './auth.guard';
import { ModulosComponent } from './modulos/modulos.component';
import { SistemaComponent } from './sistema/sistema.component';
import { UsuarioComponent } from './usuario/usuario.component'; 
import { AdminGuard } from './auth.guard.admin';
import { ClientesComponent } from './clientes/clientes.component';

const routes: Routes = [
   { path: '', redirectTo: 'login', pathMatch: 'full' },
   { path: 'gerencial', component: TelaGerencialComponent, canActivate: [AuthGuard] },
   { path: 'login', component: LoginComponent },
   { path: 'modulos', component: ModulosComponent, canActivate: [AuthGuard] },
   { path: 'sistemas', component: SistemaComponent, canActivate: [AuthGuard] },
   { path: 'usuarios', component: UsuarioComponent, canActivate: [AdminGuard] },
   { path: 'clientes', component: ClientesComponent, canActivate: [AuthGuard] }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
