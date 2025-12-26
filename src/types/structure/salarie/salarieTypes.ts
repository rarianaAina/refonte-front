export interface Salarie {
    idSalarie: number;
    matriculeSalarie: string;
    civilite: number;
    nom: string;
    nomJeuneFille: string;
    prenom: string;
    prenom2: string;
    rue: string;
    commune: string;
    codePostal: string;
    codePays: string;
    telephone: string;
    dateNaissance: string;
    idPopulation: number;
    idModelActivite: number;
    cnaps: string;
    cin: string;
}

export interface CreateSalarieData {
    idSalarie?: number,
    matriculeSalarie: string;
    civilite: number;
    nom: string;
    nomJeuneFille: string;
    prenom: string;
    prenom2: string;
    rue: string;
    commune: string;
    codePostal: string;
    codePays: string;
    telephone: string;
    dateNaissance: string;
    idPopulation: number;
    idModelActivite: number;
    cnaps: string;
    cin: string;
}

export interface UpdateSalarieData extends CreateSalarieData { }