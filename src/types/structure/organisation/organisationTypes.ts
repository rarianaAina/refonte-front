
export interface Categorie {
  idCategorie: number;
  code: string;
  intitule: string;
  flagInfosgenerales: number;
  idPlageHoraire: number;
  idJournee: number;
  droitHS: string;
  idRegle: number;
  idGroupAbs: number;
}

export interface CreateCategorieData {
  code: string;
  intitule: string;
  flagInfosgenerales: number;
  idPlageHoraire: number;
  idJournee: number;
  droitHS: string;
  idRegle: number;
  idGroupAbs: number;
}

export interface UpdateCategorieData {
  code: string;
  intitule: string;
  flagInfosgenerales: number;
  idPlageHoraire: number;
  idJournee: number;
  droitHS: string;
  idRegle: number;
  idGroupAbs: number;
}

// Département
export interface Departement {
  idDepartement: number;
  code: string;
  intitule: string;
  flagInfosgenerales: number;
  idPlageHoraire: number;
  idJournee: number;
  droitHS: string;
  idRegle: number;
  idGroupAbs: number;
}

export interface CreateDepartementData {
  idDepartement?: number;
  code: string;
  intitule: string;
  flagInfosgenerales: number;
  idPlageHoraire: number;
  idJournee: number;
  droitHS: string;
  idRegle: number;
  idGroupAbs: number;
}

export interface UpdateDepartementData {
  idDepartement: number;
  code: string;
  intitule: string;
  flagInfosgenerales: number;
  idPlageHoraire: number;
  idJournee: number;
  droitHS: string;
  idRegle: number;
  idGroupAbs: number;
}

// Service
export interface Service {
  idService: number;
  code: string;
  intitule: string;
  flagInfosgenerales: number;
  idPlageHoraire: number;
  idJournee: number;
  droitHS: string;
  idRegle: number;
  idGroupAbs: number;
}

export interface CreateServiceData {
  code: string;
  intitule: string;
  flagInfosgenerales: number;
  idPlageHoraire: number;
  idJournee: number;
  droitHS: string;
  idRegle: number;
  idGroupAbs: number;
}

export interface UpdateServiceData {
  code: string;
  intitule: string;
  flagInfosgenerales: number;
  idPlageHoraire: number;
  idJournee: number;
  droitHS: string;
  idRegle: number;
  idGroupAbs: number;
}

// Unité
export interface Unite {
  idUnite: number;
  code: string;
  intitule: string;
  flagInfosgenerales: number;
  idPlageHoraire: number;
  idJournee: number;
  droitHS: string;
  idRegle: number;
  idGroupAbs: number;
}

export interface CreateUniteData {
  code: string;
  intitule: string;
  flagInfosgenerales: number;
  idPlageHoraire: number;
  idJournee: number;
  droitHS: string;
  idRegle: number;
  idGroupAbs: number;
}

export interface UpdateUniteData {
  code: string;
  intitule: string;
  flagInfosgenerales: number;
  idPlageHoraire: number;
  idJournee: number;
  droitHS: string;
  idRegle: number;
  idGroupAbs: number;
}