// types/structure/jourferie/jourFerieTypes.ts
export interface JourFerie {
    idFerie: number;
    date: string; // Format ISO: "2025-12-19T00:00:00"
    intitule: string;
    demi: number; // 0 ou 1
    chome: number; // 0 ou 1
    taux: number;
    h1: string; // Format "HH:MM:SS"
    h2: string; // Format "HH:MM:SS"
}

export interface CreateJourFerieData {
    idFerie: number;
    date: string;
    intitule: string;
    demi: number;
    chome: number;
    taux: number;
    h1: string;
    h2: string;
}

export interface UpdateJourFerieData extends Partial<CreateJourFerieData> { }