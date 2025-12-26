export interface Activite {
    idActivite: number;
    matricule: string;
    nomPrenoms: string;
    reliquat: number;
    exercice: number;
    idPopulation?: number | null;
    idUnite?: number | null;
    idService?: number | null;
    idCategorie?: number | null;
}

export interface UpdateActiviteData {
    reliquat: number;
    exercice?: number;
}

export interface ActiviteFilters {
    population?: number | null;
    unite?: number | null;
    service?: number | null;
    categorie?: number | null;
    matricule?: string;
    nomPrenoms?: string;
    exercice?: number;
}

export interface ActiviteStats {
    totalReliquat: number;
    moyenneReliquat: number;
    count: number;
}