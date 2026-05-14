import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Router } from '@angular/router';
import { AlertComponent } from 'src/componentes/alert/alert.component';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  @ViewChild(MatSidenav)
  sidenav!: MatSidenav;
  isMobile= true;
  @Input() isSidebarCollapsed = false;
  isCollapsed = false;
  usuarioLogado: string | null = null;

  constructor(
    private observer: BreakpointObserver,
    private router: Router,
    private alerta: AlertComponent
  ) { }

  ngOnInit(): void {
    this.observer.observe(['(max-width: 800px)']).subscribe((screenSize) => {
      if(screenSize.matches){
        this.isMobile = true;
      } else {
        this.isMobile = false;
      }
    });
    console.log('usuario logado:', sessionStorage.getItem('usuario'));
    this.usuarioLogado = sessionStorage.getItem('usuario')
  }
  
  get isLoginRoute(): boolean {
    return this.router.url.startsWith('/login');
  }

  

   toggleMenu() {
     if(this.isMobile){
      this.sidenav.toggle();
      this.isCollapsed = false; // On mobile, the menu can never be collapsed
    } else {
      this.sidenav.open(); // On desktop/tablet, the menu can never be fully closed
      this.isCollapsed = !this.isCollapsed;
    }
  }


  logout() {

  this.alerta.buttonYesAndNo('Deseja realmente sair?').then((result) => {
    if (result.isConfirmed) {
        sessionStorage.clear();
        this.router.navigate(['/login']);
    }
  });
}

}
