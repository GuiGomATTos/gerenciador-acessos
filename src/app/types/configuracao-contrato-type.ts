export interface ConfigContrato {
    id?: number;
    usuario: string;
    senha: string;
    base: string;
    host: string;
    porta: number | null;
    prefixo_url: string;
    contrato:string;
    ativo?: boolean;
}

export const DEFAULT_CONFIG: ConfigContrato = {
    usuario: '',
    senha: '',
    base: '',
    host: '',
    porta: null,
    prefixo_url: '',
    contrato:''
}

export interface ClientesNaoConfigurados {
    id: number;
    cliente: string;
    numero_contrato: string;
}