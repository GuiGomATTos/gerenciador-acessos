import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfigContrato, ClientesNaoConfigurados, DEFAULT_CONFIG } from '../types/configuracao-contrato-type';
import { ConfiguracaoContratoService } from '../services/configuracao-contrato.service';
import { AlertComponent } from 'src/componentes/alert/alert.component';
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";


@Component({
  selector: 'app-cadastrar-editar-config-contrato',
  templateUrl: './cadastrar-editar-config-contrato.component.html',
  styleUrls: ['./cadastrar-editar-config-contrato.component.scss'],
})
export class CadastrarEditarConfigContratoComponent implements OnInit {

  idContrato: string | null = null;
  modoEditar = false;
  dados: ConfigContrato = { ...DEFAULT_CONFIG };
  mostrarSenha = false;
  dadosContratosClientesNaoVinculados: ClientesNaoConfigurados[] = [];
  constructor(private route: ActivatedRoute,
              private configuracaoContratoService: ConfiguracaoContratoService,
              private alerta: AlertComponent,
              private router: Router
            ){ }

  ngOnInit(): void {

    const codigoContrato = this.route.snapshot.paramMap.get('codigo');
    if (codigoContrato) {
      this.modoEditar = true;
      this.dados = {...DEFAULT_CONFIG, contrato: codigoContrato} 
      this.configuracaoContratoService.buscarConfiguracaoContrato(this.dados).subscribe((data: ConfigContrato[]) => {
        this.dados = data[0];
      });
    } else {
      this.modoEditar = false;
      this.buscarContratos();
    }
  }

  somenteNumeros(event: Event): void {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/\D/g, '');
    this.dados.porta = input.value ? Number(input.value) : null;
  }

  buscarContratos(){
    this.configuracaoContratoService.buscarContratosClienteNaoVinculados().subscribe((data: ClientesNaoConfigurados[]) => {
      this.dadosContratosClientesNaoVinculados = data;
    });
  }

  salvarConfiguracao(){
    if(this.modoEditar){
      this.configuracaoContratoService.editarConfiguracaoContrato(this.dados).subscribe(() => {
        this.alerta.success('Configuração editada com sucesso!', 'Sucesso').then(() => {
          this.router.navigate(['/configura-contrato']);
        });
      });
    }else{
      this.configuracaoContratoService.salvarConfiguracaoContrato(this.dados).subscribe(() => {
        this.alerta.success('Configuração salva com sucesso!', 'Sucesso').then(() => {
          this.router.navigate(['/configura-contrato']);
        });
      });
    }
    
  }

  cancelarVoltar(apenasVoltar: boolean = false){
    if(!apenasVoltar){
      this.alerta.buttonYesAndNo('Deseja cancelar a edição?').then((result) => {
        if (result.isConfirmed) {
          this.router.navigate(['/configura-contrato']);
        }
      });
    }else{
      this.router.navigate(['/configura-contrato']);
    }
    
  }

}