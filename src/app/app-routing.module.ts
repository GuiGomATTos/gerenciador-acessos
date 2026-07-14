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
import { CadastroContratoComponent } from './cadastro-contrato/cadastro-contrato.component';
import { PermissaoComponent } from './permissao/permissao.component';
import { VinculosComponent } from './vinculos/vinculos.component';
import { ConfiguracaoContratoComponent } from './configuracao-contrato/configuracao-contrato.component';
import { CadastrarEditarConfigContratoComponent } from './cadastrar-editar-config-contrato/cadastrar-editar-config-contrato.component';


const routes: Routes = [
   { path: '', redirectTo: 'login', pathMatch: 'full' },
   { path: 'gerencial', component: TelaGerencialComponent, canActivate: [AuthGuard] },
   { path: 'login', component: LoginComponent },
   { path: 'modulos', component: ModulosComponent, canActivate: [AuthGuard] },
   { path: 'sistemas', component: SistemaComponent, canActivate: [AuthGuard] },
   { path: 'usuarios', component: UsuarioComponent, canActivate: [AdminGuard] },
   { path: 'clientes', component: ClientesComponent, canActivate: [AuthGuard] },
   { path: 'cadastro-acessos', component: CadastroContratoComponent, canActivate: [AuthGuard] },
   { path: 'permissao', component: PermissaoComponent, canActivate: [AuthGuard] },
   { path: 'vinculos', component: VinculosComponent, canActivate: [AdminGuard] },
   { path: 'configura-contrato', component: ConfiguracaoContratoComponent, canActivate: [AuthGuard] },
   { path: 'cadastrar-contrato/:codigo', component: CadastrarEditarConfigContratoComponent, canActivate: [AuthGuard]},
  ];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
