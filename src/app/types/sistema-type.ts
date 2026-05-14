export interface FiltroSistemas {
    id: string;
    nome: string;
    descricao: string;
}

export interface Sistemas { 
    id: string;
    nome: string;
    descricao: string;
}

export const DEFAULT_SISTEMA_FILTER: FiltroSistemas = {
    id: '',
    nome: '',
    descricao: ''
};