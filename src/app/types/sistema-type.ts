export interface BaseSistema {
    id?: string;
    nome: string;
    descricao: string;
}

export const DEFAULT_SISTEMA : BaseSistema = {
    id: '',
    nome: '',
    descricao: ''
}

export type CadastrarSistema = Omit<BaseSistema, 'id'> & {
    id_sistema?: string;
}

export interface Sistemas extends BaseSistema {
    id: string;
    nome: string;
    descricao: string;
}

export interface FiltroSistema extends Partial<BaseSistema> {}

