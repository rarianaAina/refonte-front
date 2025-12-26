// types/parametres/parametresTypes.ts

// Onglet Exercice
export interface ExerciceData {
  id: number;
  anneeEnCours: number;
  dateDuJour: string;
}

// Onglet Formats
export interface FormatConfig {
  id: number;
  intitule: string;
  codePlan: number;
  longueur: number;
  forme: string;
  carFillE?: string;
  carFillA?: string;
  carFillL?: string;
  idOrganisation: number;
}

// Onglet Congés
export interface CongesConfig {
  idParamDroit: number;
  droit: number;
  idNature: number;
  anterieur: number;
}

export interface CreateCongesConfig {
  idParamDroit: number;
  droit: number;
  idNature: number;
  anterieur: number;
}

// Onglet Email
export interface EmailConfig {
  id: number;
  host: string;
  port: number;
  enableSsl: boolean;
  username: string;
  password: string;
  domaine: string;
  emailGenerique: string;
}

export interface CreateEmailConfig {
  host: string;
  port: number;
  enableSsl: boolean;
  username: string;
  password: string;
  domaine: string;
  emailGenerique: string;
}

// Configuration Active Directory
export interface ActiveDirectoryConfig {
  active: boolean;
  domaine: string;
  serveur: string;
  portLdap: number;
  utilisateurLdap: string;
  motDePasseLdap: string;
}

// Politique de mot de passe
export interface PolitiqueMotDePasse {
  validiteMois: number;
  exigerMinuscule: boolean;
  exigerMajuscule: boolean;
  exigerChiffre: boolean;
  exigerSpecial: boolean;
  longueurMin: number;
  longueurMax: number;
  caractereAutorise: string;
}



export interface AuthentificationConfig {
  id: number;
  activeDirectory: ActiveDirectoryConfig;
  politiqueMotDePasse: PolitiqueMotDePasse;
}

// Onglet Session
export interface SessionConfig {
  idSessionParam: number;
  duree: number;
  autoDeconnexion: number;
}

export interface CreateSessionConfig {
  duree: number;
  autoDeconnexion: number;
}