export interface Permissao {
  id: number;
  id_sistema: number;
  nome: string;
  descricao: string;
  id_pai: number | null;

  filhos?: Permissao[];
  aberto?: boolean;
  selecionado?: boolean;

  cadastrandoFilho?: boolean;
  novoNome?: string;
  novaDescricao?: string;
}

export interface SistemaPermissao {
  id_sistema: number | string;
  nome: string;
  descricao: string;
  id_pai?: number | null;
}


export interface PermissaoModulo {
  id?:number,
  id_modulo: number,
  id_permissao: number
}