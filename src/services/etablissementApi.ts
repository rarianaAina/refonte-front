// services/etablissementApi.ts
import type { FormData } from '../types/etablissementTypes';
import type { Pays } from '../types/pays/paysTypes';
import { API_BASE_URL, parseResponse } from '../lib/api';

// Interface pour les données de l'API
interface ApiEtablissement {
  idEta: number;
  codeEtab: string;
  intitule: string;
  activite: string;
  rue1: string;
  rue2: string;
  commune: string;
  codePostal: string;
  idPays: number;
  telephone1: string;
  telephone2: string;
  fax: string;
  commentaire: string;
  flagInfosGenerales: any;
  tva: string;
  codeNAF: string;
  debutAnnee: number | null;
  debutSemaine: number | null;
  tenirIO: number | null;
  correctionAuto: any;
  ecartJourne: number | null;
  intervalle: string | null;
  debut: string | null;
  fin: string | null;
  ouvert: number | null;
  nbLigne: number | null;
  numCnaps: string;
}

// Cache pour les pays
let paysCache: Pays[] | null = null;

// Fonction pour récupérer tous les pays
const getAllPays = async (): Promise<Pays[]> => {
  if (paysCache) {
    return paysCache;
  }

  const response = await fetch(`${API_BASE_URL}/Pays`);

  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des pays');
  }

  paysCache = await response.json();
  return paysCache;
};

// Fonction pour transformer les données de l'API vers notre format
const transformApiToFormData = (apiData: ApiEtablissement): FormData => {
  return {
    // Données d'identification
    idEta: apiData.idEta || 0,
    codeEtab: apiData.codeEtab || '',
    intitule: apiData.intitule || '',
    activite: apiData.activite || '',
    rue1: apiData.rue1 || '',
    rue2: apiData.rue2 || '',
    codePostal: apiData.codePostal || '',
    idPays: apiData.idPays || 1,
    telephone1: apiData.telephone1 || '',
    telephone2: apiData.telephone2 || '',
    fax: apiData.fax || '',
    commentaire: apiData.commentaire || '',
    flagInfosGenerales: apiData.flagInfosGenerales || 0,
    tva: apiData.tva || '',
    codeNAF: apiData.codeNAF || '',

    // Paramètres
    debutAnnee: apiData.debutAnnee || 1,
    debutSemaine: apiData.debutSemaine || 1,
    tenirIO: apiData.tenirIO || 0,
    correctionAuto: apiData.correctionAuto || '',
    ecartJourne: apiData.ecartJourne || 0,
    intervalle: apiData.intervalle || '',
    debut: apiData.debut || '',
    fin: apiData.fin || '',
    ouvert: apiData.ouvert || 1,
    nbLigne: apiData.nbLigne || 20,
    numCnaps: apiData.numCnaps || ''
  };
};

// Fonction pour transformer nos données vers le format API
const transformFormDataToApi = (formData: FormData): any => {
  return {
    idEta: formData.idEta,
    codeEtab: formData.codeEtab,
    intitule: formData.intitule,
    activite: formData.activite,
    rue1: formData.rue1,
    rue2: formData.rue2,
    codePostal: formData.codePostal,
    idPays: formData.idPays,
    telephone1: formData.telephone1,
    telephone2: formData.telephone2,
    fax: formData.fax,
    commentaire: formData.commentaire,
    flagInfosGenerales: formData.flagInfosGenerales,
    tva: formData.tva,
    codeNAF: formData.codeNAF,
    debutAnnee: formData.debutAnnee,
    debutSemaine: formData.debutSemaine,
    tenirIO: formData.tenirIO,
    correctionAuto: formData.correctionAuto,
    ecartJourne: formData.ecartJourne,
    intervalle: formData.intervalle,
    debut: formData.debut,
    fin: formData.fin,
    ouvert: formData.ouvert,
    nbLigne: formData.nbLigne,
    numCnaps: formData.numCnaps
  };
};

export const etablissementApi = {
  // Récupérer les données de l'établissement
  async getEtablissement(): Promise<FormData> {
    const response = await fetch(`${API_BASE_URL}/Etablissement`);

    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des données de l\'établissement');
    }

    const apiData: ApiEtablissement = await response.json();
    return transformApiToFormData(apiData);
  },

  // Récupérer la liste des pays
  async getPaysList(): Promise<Pays[]> {
    return await getAllPays();
  },

  // Sauvegarder les données complètes de l'établissement
  async saveEtablissement(data: FormData): Promise<{ success: boolean; message: string }> {
    const apiData = transformFormDataToApi(data);

    console.log('Données envoyées à l\'API (saveEtablissement):', apiData);

    const response = await fetch(`${API_BASE_URL}/Etablissement`, {

      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(apiData),
    });
    console.log(response);
    return parseResponse(response);
  },

  // Méthode pour récupérer un pays par ID (utile pour l'affichage)
  async getPaysById(idPays: number): Promise<Pays | null> {
    try {
      const paysList = await getAllPays();
      return paysList.find(p => p.idPays === idPays) || null;
    } catch (error) {
      console.error('Erreur lors de la récupération du pays:', error);
      return null;
    }
  }
};