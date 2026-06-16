export interface BaseModulo {
  id_sistema: string;
  nome: string;
  descricao: string;
}

export interface Modulo extends BaseModulo {
  id: string;
}

export interface CadastroModulo extends BaseModulo {
  id?: string;
}

export interface FiltroModulos extends Partial<Modulo> {}

export const DEFAULT_MODULO: BaseModulo = {
  descricao:'',
  nome: '',
  id_sistema: ''
}