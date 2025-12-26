export interface Sanction {
    idSanction: number;
    codeSanction: string;
    intitule: string;
    intituleType: string;
    idTypeSanction: number;
    validite: number;
    impactPaie: 0 | 1;  // 0 = non, 1 = oui
    impactAbsence: 0 | 1;  // 0 = non, 1 = oui
    duree: number;
    validation: number | null;
}

export interface CreateSanctionData {
    idSanction: number;
    codeSanction: string;
    intitule: string;
    idTypeSanction: number;
    validite: number;
    impactPaie: 0 | 1;
    impactAbsence: 0 | 1;
    duree: number;
    validation: number | null;
}

export interface UpdateSanctionData extends CreateSanctionData { }