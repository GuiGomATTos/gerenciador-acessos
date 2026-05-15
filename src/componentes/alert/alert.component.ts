import { Injectable } from '@angular/core';
import Swal, { SweetAlertOptions, SweetAlertResult, SweetAlertIcon } from 'sweetalert2';
@Injectable({
  providedIn: 'root'
})
export class AlertComponent {

  info(message: string, title: string = '', options?: SweetAlertOptions): Promise<SweetAlertResult> {
    return Swal.fire({
      title: title,
      text: message,
      icon: 'info',
      allowEnterKey: true,
      allowEscapeKey: true,
      ...options
    });
  }

  warning(message: string, title: string = "Alerta!", options?: SweetAlertOptions): Promise<SweetAlertResult> {
    return Swal.fire({
      title: title,
      text: message,
      icon: 'warning',
      allowEnterKey: true,
      allowEscapeKey: true,
      ...options
    });
  }

  error(message: string, title: string = "", options?: SweetAlertOptions): Promise<SweetAlertResult> {
    return Swal.fire({
      title: title,
      text: message,
      icon: 'error',
      allowEnterKey: false,
      allowEscapeKey: false,
      ...options
    });
  }

  success(message: string = " Executado com sucesso! ", title: string = " SUCESSO ! ", options?: SweetAlertOptions): Promise<SweetAlertResult> {
    return Swal.fire({
      title: title,
      text: message,
      icon: 'success',
      allowEnterKey: true,
      allowEscapeKey: true,
      ...options
    });
  }

  successBottomEnd(title: string = 'Sucesso'): Promise<SweetAlertResult> {
    return this.toast(title, 'success');
  }

  buttonYesAndNo(title: string = 'DESEJA CONFIRMAR?', text: string = '', options?: SweetAlertOptions): Promise<SweetAlertResult> {
    return Swal.fire({
      title,
      text,
      icon: 'warning',
      showCancelButton: true,
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sim',
      cancelButtonText: 'Não',
      heightAuto: false,   // evita que o modal “empurre” o layout
      backdrop: true, 
      ...options
    });
  }

  toast(texto: string, tipo: SweetAlertIcon = 'info', tempo: number = 3000) {
    return Swal.fire({
      toast: true,
      title: texto,
      position: 'bottom-end',
      showConfirmButton: false,
      timer: tempo,
      icon: tipo
    })
  }

  loading(title: string = 'Aguarde...') {
    Swal.fire({ title, allowOutsideClick: false, didOpen: () => Swal.showLoading() });
  }

  close() {
    Swal.close();
  }

  inputTypeText(titulo: string, label: string, msgErro: string, options?: SweetAlertOptions) {
    return Swal.fire({
      title: titulo,
      text: label,
      input: 'text',
      showCancelButton: true,
      showConfirmButton: true,
      confirmButtonText: 'SALVAR',
      cancelButtonText: 'CANCELAR',
      inputValidator: (value) => {
        if (!value) {
          return msgErro
        }
        return undefined
      },
      //...options
    })
  }

}
