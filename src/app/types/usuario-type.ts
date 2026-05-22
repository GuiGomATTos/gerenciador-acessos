export interface BaseUsuario {
    id?: string;
    nome: string;
    login: string;
    ativo?: boolean;
    senha?: string;
}

export const DEFAULT_USUARIO: BaseUsuario = {
    id: '',
    nome: '',
    login: '',
    ativo: false,
    senha: ''
}

export type CadastrarUsuario = Omit<BaseUsuario, 'id'>


export interface Usuarios extends BaseUsuario {
    id: string;
    ativo: boolean;
}

export interface FiltroUsuarios extends Partial<BaseUsuario> {}