import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class QueryBuilderComponent {

  /**
   * Recebe um objeto de filtro e monta a query string automaticamente
   * @param filtro Objeto com campos e valores
   * @param eqFields Campos que devem usar igualdade (eq)
   * @returns string de query pronta para usar
   */
  buildQuery(filtro: Record<string, any>, eqFields: string[] = ['codigo']): string {
    const params = Object.entries(filtro)
      .filter(([_, valor]) => valor !== undefined && valor !== null && valor.toString().trim() !== '')
      .map(([campo, valor]) => {
        if (eqFields.includes(campo)) {
          // campo tratado como igualdade
          return `${campo === 'codigo' ? 'id' : campo}=eq.${valor}`;
        }
        // demais campos tratados como ilike
        return `${campo}=ilike.*${valor}*`;
      })
      .join('&');
    console.log('Query gerada:', params);
    return params ? `?${params}` : '';
  }
}
