export interface FamilleData {
    idFamilleNature: number,
    nomFamille: string,
    plafond: string
}

export interface CreateFamilleData {
    idFamilleNature: number,
    nomFamille: string,
    plafond: string
}

export interface UpdateFamilleData extends CreateFamilleData { }
