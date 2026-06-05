export interface ContratosSemVinculo {
    id:number,
    cnpj:string,
    nome_fantasia: string
}

export interface InformacoesContrato {
    cnpj_contratada : string,
    cnpj_contratante: string, 
    comissoes:string,
    cpf_representante: string,
    data_fim: Date,
    data_inicio: Date,
    id:number,
    id_contrato:string,
    id_documento:string,
    id_pasta_cofre:string,
    nome_fantasia_contratante:string
    nome_representante: string
}

export interface DadosContratoSelecionado {
    cliente: string,
    contrato: number,
    data_inicio: Date,
    id:number,
    modulos: {
        modulo:string
    }[],
    sistemas: {
        nome: string
    }[]
}