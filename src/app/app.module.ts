import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon'; 
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { TelaGerencialComponent } from './tela-gerencial/tela-gerencial.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { ModulosComponent } from './modulos/modulos.component';
import { AuthInterceptor } from './auth.interceptor';
import { PaginatorComponent } from 'src/componentes/paginator/paginator.component';
import { SistemaComponent } from './sistema/sistema.component';
import { UsuarioComponent } from './usuario/usuario.component';
import { ClientesComponent } from './clientes/clientes.component';
import { PermissaoComponent } from './permissao/permissao.component';
import { MatSelectModule } from '@angular/material/select';
import { NgxMatSelectSearchModule } from 'ngx-mat-select-search';
import { MatMultiSelectSearchComponent } from './mat-multi-select-search/mat-multi-select-search.component';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatExpansionModule } from '@angular/material/expansion';
import { CadastroContratoComponent } from './cadastro-contrato/cadastro-contrato.component';
import { A11yModule } from "@angular/cdk/a11y";
import { VinculosComponent } from './vinculos/vinculos.component';
import { ArvorePermissaoComponent } from './arvore-permissao/arvore-permissao.component';
import { ConfiguracaoContratoComponent } from './configuracao-contrato/configuracao-contrato.component';
import { CadastrarEditarConfigContratoComponent } from './cadastrar-editar-config-contrato/cadastrar-editar-config-contrato.component';
 


@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    TelaGerencialComponent,
    SidebarComponent,
    ModulosComponent,
    PaginatorComponent,
    SistemaComponent,
    UsuarioComponent,
    ClientesComponent,
    PermissaoComponent,
    MatMultiSelectSearchComponent,
    CadastroContratoComponent,
    VinculosComponent,
    ArvorePermissaoComponent,
    ConfiguracaoContratoComponent,
    CadastrarEditarConfigContratoComponent,  
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    MatIconModule,
    MatButtonModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatFormFieldModule,
    MatInputModule,
    MatMenuModule,
    MatTableModule,
    MatSelectModule,
    ReactiveFormsModule,
    NgxMatSelectSearchModule,
    MatCheckboxModule,
    MatExpansionModule,
    A11yModule,
],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
