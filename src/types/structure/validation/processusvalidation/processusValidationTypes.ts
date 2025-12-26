export interface ProcessusValidation {
    idProcessus: number;
    nomProc: string;
    idPopulation: number | null;
    idDepartement: number | null;
    structure: number;
}

export interface CreateProcessusValidationData {
    idProcessus: number;
    nomProc: string;
    idPopulation?: number | null;
    idDepartement?: number | null;
    structure?: number;
}

export interface UpdateProcessusValidationData {
    nomProc?: string;
    idPopulation?: number | null;
    idDepartement?: number | null;
    structure?: number;
}

export interface ProcessusEtape {
    idProcEtape: number;
    idProcessus: number;
    idEtape: number;
    initFinal: number;
    ordre: number;
}

export interface ProcessusNature {
    idProcNature: number;
    idNature: number;
    idProcessus: number;
}