export interface Conge {
    idConge?: number;
    matricule: string;
    idNatureEvenement: number;
    idNatureAbsence?: number | null;
    dateDebut: string;
    dateFin?: string | null;
    dureeJours: number;
    dureeHeures: number;
    motif: string;
    pieceJointe?: File | null;
    statut?: 'en_attente' | 'valide' | 'rejete';
    dateSaisie?: string;
    solde?: number;
    fonction?: string;
    etablissement?: string;
}

export interface CreateCongeData {
    matricule: string;
    idNatureEvenement: number;
    idNatureAbsence?: number | null;
    dateDebut: string;
    dateFin?: string | null;
    dureeJours: number;
    dureeHeures: number;
    motif: string;
    pieceJointe?: File | null;
}

export interface UpdateCongeData extends Partial<CreateCongeData> { }