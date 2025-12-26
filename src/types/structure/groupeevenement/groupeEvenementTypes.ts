export interface Groupe {
    idGroupAbs: number;
    code: string;
    nom: string;
}

export interface CreateGroupeData {
    idGroupAbs?: number;
    code: string;
    nom: string;
}

export interface Famille {
    idFamilleNature: number;
    nomFamille: string;
    plafond: string;
}

export interface UpdateGroupeData extends CreateGroupeData { }