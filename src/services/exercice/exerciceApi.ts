import type { Exercice, ExerciceFormData } from '../../types/exercice/exerciceTypes';
import { API_BASE_URL, parseResponse } from '../../lib/api';

export const exerciceApi = {
  // Récupérer tous les exercices
  async getAllExercices(): Promise<Exercice[]> {
    const response = await fetch(`${API_BASE_URL}/Exercice`);

    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des exercices');
    }

    return await response.json();
  },

  // Créer un nouvel exercice - avec format de date corrigé
  async createExercice(exerciceData: ExerciceFormData): Promise<{ success: boolean; message: string }> {
    try {
      // Validation de l'année
      const annee = parseInt(exerciceData.annee);
      if (isNaN(annee) || annee < 1900 || annee > 9999) {
        return { success: false, message: 'Année invalide' };
      }

      // Conversion des dates au format attendu par l'API
      const formatDateForAPI = (dateString: string): string => {
        const date = new Date(dateString);

        // Validation de la date
        if (isNaN(date.getTime())) {
          throw new Error('Date invalide');
        }

        // Vérification des limites SQL Server
        const minDate = new Date('1753-01-01');
        const maxDate = new Date('9999-12-31');

        if (date < minDate || date > maxDate) {
          throw new Error('Date hors des limites SQL Server (1753-9999)');
        }

        // Format: "YYYY-MM-DDTHH:mm:ss" (format ISO)
        return date.toISOString();
      };

      const apiData = {
        annee: annee,
        debut: formatDateForAPI(exerciceData.dateDebut),
        fin: formatDateForAPI(exerciceData.dateFin),
        //statut: 0
      };

      console.log('🔄 Données envoyées à l\'API:', JSON.stringify(apiData, null, 2));

      const response = await fetch(`${API_BASE_URL}/Exercice`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(apiData),
      });

      const result = await parseResponse(response);
      console.log('✅ Réponse de l\'API:', result);

      return result;
    } catch (error) {
      console.error('❌ Erreur dans createExercice:', error);
      const errorMessage = error instanceof Error ? error.message : 'Erreur de format de date';
      return { success: false, message: errorMessage };
    }
  },

  // Mettre à jour un exercice
  async updateExercice(id: number, exerciceData: Partial<ExerciceFormData>): Promise<{ success: boolean; message: string }> {
    const apiData: any = {};

    if (exerciceData.annee) {
      apiData.annee = parseInt(exerciceData.annee);
    }
    if (exerciceData.dateDebut) {
      apiData.debut = `${exerciceData.dateDebut}T00:00:00`;
    }
    if (exerciceData.dateFin) {
      apiData.fin = `${exerciceData.dateFin}T00:00:00`;
    }

    console.log('🔄 Données de mise à jour:', apiData);

    const response = await fetch(`${API_BASE_URL}/Exercice/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(apiData),
    });

    return parseResponse(response);
  },

  // Ouvrir un exercice
  async ouvrirExercice(id: number): Promise<{ success: boolean; message: string }> {
    const response = await fetch(`${API_BASE_URL}/exercice/${id}/ouvrir`, {
      method: 'PATCH',
    });

    return parseResponse(response);
  },

  // Fermer un exercice
  async fermerExercice(id: number): Promise<{ success: boolean; message: string }> {
    const response = await fetch(`${API_BASE_URL}/exercice/${id}/fermer`, {
      method: 'PATCH',
    });

    return parseResponse(response);
  },

  // Générer les semaines
  async genererSemaines(id: number): Promise<{ success: boolean; message: string }> {
    const response = await fetch(`${API_BASE_URL}/Exercice/${id}/generer-semaines`, {
      method: 'POST',
    });

    return parseResponse(response);
  },

  // Générer le calendrier
  async genererCalendrier(id: number): Promise<{ success: boolean; message: string }> {
    const response = await fetch(`${API_BASE_URL}/Exercice/${id}/generer-calendrier`, {
      method: 'POST',
    });

    return parseResponse(response);
  }
};