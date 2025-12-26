// services/paramgen/formatsService.ts
import type { FormatConfig } from '../../types/paramgen/parametresTypes';
import type { Organisation } from '../../types/organisation/organisationTypes';
import { API_BASE_URL } from '../../lib/api';

export const formatsService = {
  async getFormats(): Promise<FormatConfig[]> {
    const response = await fetch(`${API_BASE_URL}/organisation-config`);
    if (!response.ok) throw new Error('Erreur lors de la récupération des formats');
    return response.json();
  },

  async getOrganisations(): Promise<Organisation[]> {
    const response = await fetch(`${API_BASE_URL}/organisation`);
    if (!response.ok) throw new Error('Erreur lors de la récupération des organisations');
    return response.json();
  },

  async saveFormats(data: FormatConfig[]): Promise<FormatConfig[]> {
    const response = await fetch(`${API_BASE_URL}/organisation-config`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Erreur lors de la sauvegarde des formats');
    return response.json();
  }
};