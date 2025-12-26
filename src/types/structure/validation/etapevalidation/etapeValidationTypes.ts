export interface EtapeValidation {
    idEtape: number;
    nomEtape: string;
    idSalarieValideur: number;
}

export interface CreateEtapeValidationData {
    idEtape: number;
    nomEtape: string;
    idSalarieValideur: number;
}

export interface UpdateEtapeValidationData extends CreateEtapeValidationData { }