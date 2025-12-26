import type { ExerciceData } from '../../types/paramgen/parametresTypes';
import { API_BASE_URL } from '../../lib/api';

export const exerciceService = {
  async getExercice(): Promise<ExerciceData> {
    const response = await fetch(`${API_BASE_URL}/parametres/exercice`);
    if (!response.ok) throw new Error('Erreur lors de la récupération des paramètres exercice');
    return response.json();
  },

  async saveExercice(data: ExerciceData): Promise<ExerciceData> {
    const response = await fetch(`${API_BASE_URL}/parametres/exercice`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Erreur lors de la sauvegarde des paramètres exercice');
    return response.json();
  }
};