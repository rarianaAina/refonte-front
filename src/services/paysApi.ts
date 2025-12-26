import type { Pays, PaysFormData } from '../types/pays/paysTypes';
import { API_BASE_URL, apiUtils } from '../lib/api';

export const paysApi = {
  // Récupérer tous les pays
  async getAllPays(): Promise<Pays[]> {
    return apiUtils.get<Pays[]>(`${API_BASE_URL}/Pays`);
  },

  // Récupérer un pays par son ID
  async getPaysById(id: number): Promise<Pays> {
    return apiUtils.get<Pays>(`${API_BASE_URL}/Pays/${id}`);
  },

  // Créer un nouveau pays
  async createPays(paysData: PaysFormData): Promise<{ success: boolean; message: string }> {
    return apiUtils.post(`${API_BASE_URL}/Pays`, paysData);
  },

  // Mettre à jour un pays
  async updatePays(id: number, paysData: PaysFormData): Promise<{ success: boolean; message: string }> {
    return apiUtils.put(`${API_BASE_URL}/Pays/${id}`, paysData);
  },

  // Supprimer un pays
  async deletePays(id: number): Promise<{ success: boolean; message: string }> {
    return apiUtils.delete(`${API_BASE_URL}/Pays/${id}`);
  }
};