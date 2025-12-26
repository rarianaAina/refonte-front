import type { CampaignMonth, CreateCampagneData } from '../../types/campagne/campagneTypes';
import type { Exercice } from '../../types/exercice/exerciceTypes';
import { API_BASE_URL, parseResponse } from '../../lib/api';

export interface PeriodeOuverte {
  idPeriode: number;
  idExercice: number;
  mois: string;
  debut: string;
  fin: string;
  nbSem: number;
  periodeLabel: string;
  statut: string;
  semD: number;
  semF: number;
  moisD: number | null;
  moisF: number | null;
  ptravail: any | null;
  debutReel: string | null;
  finReel: string | null;
  exercice: any | null;
}

export const campagneService = {

  async getExercices(): Promise<Exercice[]> {
    const response = await fetch(`${API_BASE_URL}/exercice`);
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des exercices');
    }
    return response.json();
  },

  // Récupérer les campagnes par exercice
  async getCampagnesByExercice(idExercice: number): Promise<CampaignMonth[]> {
    const response = await fetch(`${API_BASE_URL}/periode/periodeExercice/${idExercice}`);
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des campagnes');
    }
    return response.json();
  },

  // Récupérer toutes les campagnes
  async getCampagnes(): Promise<CampaignMonth[]> {
    const response = await fetch(`${API_BASE_URL}/periode`);
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des campagnes');
    }
    return response.json();
  },

  // NOUVEAU : Récupérer les périodes ouvertes
  async getPeriodesOuvertes(): Promise<PeriodeOuverte[]> {
    const response = await fetch(`${API_BASE_URL}/periode/periode-ouvert`);
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des périodes ouvertes');
    }
    return response.json();
  },

  // NOUVEAU : Changer la période en cours
  async changerPeriodeEnCours(idPeriode: number): Promise<boolean> {
    const response = await fetch(`${API_BASE_URL}/periode/set-periode-ouvert/${idPeriode}`, {
      method: 'PUT', // Utiliser PUT comme dans Swagger
      headers: {
        'Content-Type': 'application/json',
      },
      // Pas de body puisque l'ID est dans l'URL
    });

    console.log('🔍 URL appelée:', `${API_BASE_URL}/periode/set-periode-ouvert/${idPeriode}`);
    console.log('🔍 Méthode: PUT');

    if (!response.ok) {
      let errorMessage = `Erreur ${response.status} lors du changement de période`;

      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorData.title || errorMessage;
        console.error('🔍 Détails de l\'erreur:', errorData);
      } catch (jsonError) {
        try {
          const errorText = await response.text();
          errorMessage = errorText || errorMessage;
          console.error('🔍 Erreur texte:', errorText);
        } catch (textError) {
          console.error('🔍 Impossible de lire le corps de l\'erreur');
        }
      }

      throw new Error(errorMessage);
    }

    // Vérifier si la réponse a du contenu
    const responseText = await response.text();
    console.log('🔍 Réponse API:', responseText);

    if (responseText && responseText.trim() !== '') {
      try {
        const result = JSON.parse(responseText);
        console.log('✅ Période changée avec succès:', result);
        return true;
      } catch (parseError) {
        console.warn('⚠️ Réponse non-JSON mais changement réussi (statut 200)');
        return true;
      }
    } else {
      console.log('✅ Période changée avec succès (réponse vide)');
      return true;
    }
  },
  // Créer une nouvelle campagne
  async createCampagne(campagneData: CreateCampagneData): Promise<boolean> {
    console.log('🔍 Données envoyées à l\'API:', JSON.stringify(campagneData, null, 2));

    try {
      const response = await fetch(`${API_BASE_URL}/periode`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(campagneData),
      });

      console.log('🔍 Status de la réponse:', response.status);

      if (!response.ok) {
        let errorMessage = `Erreur ${response.status} lors de la création de la campagne`;

        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorData.title || errorMessage;
          console.error('🔍 Erreur JSON de l\'API:', errorData);
        } catch (jsonError) {
          try {
            const errorText = await response.text();
            errorMessage = errorText || errorMessage;
            console.error('🔍 Erreur texte de l\'API:', errorText);
          } catch (textError) {
            console.error('🔍 Impossible de lire le corps de l\'erreur');
          }
        }

        throw new Error(errorMessage);
      }

      const responseText = await response.text();
      console.log('🔍 Corps de la réponse:', responseText);

      if (responseText && responseText.trim() !== '') {
        try {
          const result = JSON.parse(responseText);
          console.log('✅ Campagne créée avec succès:', result);
          return true;
        } catch (parseError) {
          console.warn('⚠️ Réponse non-JSON mais création réussie (statut 200)');
          return true;
        }
      } else {
        console.log('✅ Campagne créée avec succès (réponse vide)');
        return true;
      }

    } catch (error) {
      console.error('❌ Erreur complète:', error);
      throw error;
    }
  },

  // Mettre à jour une campagne
  async updateCampagne(id: number, campagneData: Partial<CampaignMonth>): Promise<CampaignMonth> {
    const response = await fetch(`${API_BASE_URL}/periode/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(campagneData),
    });
    if (!response.ok) {
      throw new Error('Erreur lors de la mise à jour de la campagne');
    }
    return response.json();
  },

  // Supprimer une campagne
  async deleteCampagne(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/periode/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Erreur lors de la suppression de la campagne');
    }
  },

  async ouvrirPeriode(idPeriode: number): Promise<boolean> {
    const response = await fetch(`${API_BASE_URL}/periode/ouverture/${idPeriode}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    console.log('🔍 OUVERTURE - URL appelée:', `${API_BASE_URL}/periode/ouverture/${idPeriode}`);

    if (!response.ok) {
      let errorMessage = `Erreur ${response.status} lors de l'ouverture de la période`;

      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorData.title || errorMessage;
        console.error('🔍 OUVERTURE - Détails de l\'erreur:', errorData);
      } catch (jsonError) {
        try {
          const errorText = await response.text();
          errorMessage = errorText || errorMessage;
          console.error('🔍 OUVERTURE - Erreur texte:', errorText);
        } catch (textError) {
          console.error('🔍 OUVERTURE - Impossible de lire le corps de l\'erreur');
        }
      }

      throw new Error(errorMessage);
    }

    const responseText = await response.text();
    console.log('🔍 OUVERTURE - Réponse API:', responseText);

    if (responseText && responseText.trim() !== '') {
      try {
        const result = JSON.parse(responseText);
        console.log('✅ Période ouverte avec succès:', result);
        return true;
      } catch (parseError) {
        console.warn('⚠️ OUVERTURE - Réponse non-JSON mais opération réussie');
        return true;
      }
    } else {
      console.log('✅ Période ouverte avec succès (réponse vide)');
      return true;
    }
  },

  // CLÔTURE de période
  async cloturerPeriode(idPeriode: number): Promise<boolean> {
    const response = await fetch(`${API_BASE_URL}/periode/cloture/${idPeriode}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    console.log('🔍 CLÔTURE - URL appelée:', `${API_BASE_URL}/periode/cloture/${idPeriode}`);

    if (!response.ok) {
      let errorMessage = `Erreur ${response.status} lors de la clôture de la période`;

      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorData.title || errorMessage;
        console.error('🔍 CLÔTURE - Détails de l\'erreur:', errorData);
      } catch (jsonError) {
        try {
          const errorText = await response.text();
          errorMessage = errorText || errorMessage;
          console.error('🔍 CLÔTURE - Erreur texte:', errorText);
        } catch (textError) {
          console.error('🔍 CLÔTURE - Impossible de lire le corps de l\'erreur');
        }
      }

      throw new Error(errorMessage);
    }

    const responseText = await response.text();
    console.log('🔍 CLÔTURE - Réponse API:', responseText);

    if (responseText && responseText.trim() !== '') {
      try {
        const result = JSON.parse(responseText);
        console.log('✅ Période clôturée avec succès:', result);
        return true;
      } catch (parseError) {
        console.warn('⚠️ CLÔTURE - Réponse non-JSON mais opération réussie');
        return true;
      }
    } else {
      console.log('✅ Période clôturée avec succès (réponse vide)');
      return true;
    }
  }
};