import type { Unite, CreateUniteData } from '../../../types/structure/organisation/organisationTypes';
import { API_BASE_URL } from '../../../lib/api';

export const uniteService = {
  async getUnites(): Promise<Unite[]> {
    const response = await fetch(`${API_BASE_URL}/unite`);
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des unités');
    }
    return response.json();
  },

  async createUnite(uniteData: CreateUniteData): Promise<boolean> {
    const response = await fetch(`${API_BASE_URL}/unite`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(uniteData),
    });
    if (!response.ok) {
      throw new Error('Erreur lors de la création de l\'unité');
    }
    return true;
  },

  async updateUnite(id: number, uniteData: CreateUniteData): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/unite/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(uniteData),
    });
    if (!response.ok) {
      throw new Error('Erreur lors de la mise à jour de l\'unité');
    }
  },

  async deleteUnite(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/unite/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Erreur lors de la suppression de l\'unité');
    }
  }
};