export interface TypeSemaine {
    idRegle: number;
    nom: string;
    jourTravail: number;
    jourRepos: number;
}

export interface CreateTypeSemaineData {
    nom: string;
    jourTravail: number;
    jourRepos: number;
}

export interface UpdateTypeSemaineData extends CreateTypeSemaineData { }