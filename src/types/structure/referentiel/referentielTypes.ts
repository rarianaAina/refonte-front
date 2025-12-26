export interface Population {
    idPopulation: number;
    code: string;
    intitule: string;
}

export interface ModelActivite {
    idModeleActivite: number;
    code: string;
    intitule: string;
}

export interface Civilite {
    id: number;
    code: string;
    libelle: string;
}

export interface Pays {
    codePays: string;
    libelle: string;
    idPays: number;
    code: string;
    intitule: string;
    codeISO2: string;
}