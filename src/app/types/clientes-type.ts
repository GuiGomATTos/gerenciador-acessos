export interface BaseClientes {
  nome: string;
  nomeFantasia: string;
  documento: string;
};

export const DEFAULT_FILTRO_CLIENTES: BaseClientes = { 
  nome: '',
  nomeFantasia: '',
  documento: ''
};

export interface ClientesCadastro {
  codigo: number;
  nome: string;
  nome_fantasia: string;
  documento: string;
  logradouro: string;
  numero: string;
  complemento: string;
  bairro: string;
  cep: string;
  cidade: string;
  estado: string;
  pais: string;
  email: string;
  telefone: string;
  ativo: boolean;
  razao_social: string;
  id_contrato: number;
}


export interface FiltroClientes extends Partial<BaseClientes> {};

export interface Clientes extends BaseClientes {
  cnpj: string;
};


export interface ClienteContrato {
  codigo: string,
  documento: string,
  nome_fantasia:string
}


