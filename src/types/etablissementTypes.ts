export interface FormData {
  // Identification
  idEta: number;
  codeEtab: string;
  intitule: string;
  activite: string;
  idPays: number;
  commentaire: string;

  // Adresse
  rue1: string;
  rue2: string;
  codePostal: string;

  // Télécommunication
  telephone1: string;
  telephone2: string;
  fax: string;

  // Immatriculation
  tva: string;
  codeNAF: string;
  numCnaps: string;

  // Informations générales
  flagInfosGenerales: number;
  correctionAuto: string;

  // Paramètres (exemples)
  param1?: string;
  param2?: number;
  optionActive?: boolean;
  ecartJourne: number;
}

export interface EtablissementFormProps {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  t?: any; // Pour la traduction si nécessaire
}

export interface TabProps extends EtablissementFormProps {
  // Supprimer onSave et onCancel des props des tabs
}