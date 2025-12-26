export interface Delegation {
    idDelegation: number;
    idSalarieDelegue: number;
    mailDelegue: string;
    periodeDebut: string;
    periodeFin: string;
    idSalarieCedant: number;
    actif: number; // 0 = inactif, 1 = actif
    idEtape: number;
    nomDelegue: string | null;
    nomCedant: string | null;
    nomEtape: string | null;
}

export interface CreateDelegationData {
    idSalarieDelegue: number;
    mailDelegue: string;
    periodeDebut: string; // Format ISO
    periodeFin: string;   // Format ISO
    idSalarieCedant: number;
    actif?: number;
    idEtape: number;
    nomDelegue?: string;
    nomCedant?: string;
    nomEtape?: string;
}

export interface UpdateDelegationData extends Partial<CreateDelegationData> {
    // Les champs optionnels sont hérités de CreateDelegationData
}

export interface Valideur {
    idValideur: number;
    nomValideur: string;
    matricule?: string;
    email?: string;
}

export interface Salarie {
    idSalarie: number;
    matricule: string;
    nom: string;
    prenom: string;
    email?: string;
    idDepartement?: number;
}

export interface Departement {
    idDepartement: number;
    code: string;
    intitule: string;
}