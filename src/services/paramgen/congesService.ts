import type { CongesConfig, CreateCongesConfig } from '../../types/paramgen/parametresTypes';
import { API_BASE_URL } from '../../lib/api';

export const congesService = {
  async getConges(): Promise<CongesConfig[]> {
    const response = await fetch(`${API_BASE_URL}/parametreconge`);
    if (!response.ok) throw new Error('Erreur lors de la récupération des paramètres congés');
    return response.json();
  },

  async updateConges(data: CongesConfig): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/parametreconge/${data.idParamDroit}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      let errorMessage = 'Erreur lors de la mise à jour des paramètres congés';
      try {
        const errorText = await response.text();
        if (errorText) errorMessage = errorText;
      } catch {
        // Garder le message par défaut
      }
      throw new Error(errorMessage);
    }

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return response.json();
    }
  },

  async createConges(data: CreateCongesConfig): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/parametreconge`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      let errorMessage = 'Erreur lors de la création des paramètres congés';
      try {
        const errorText = await response.text();
        if (errorText) errorMessage = errorText;
      } catch {
        // Garder le message par défaut
      }
      throw new Error(errorMessage);
    }

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return response.json();
    }
  }
};