import type { ModelActivite, CreateModelActiviteData, UpdateModelActiviteData } from '../../../types/structure/feuilleactivite/feuilleActiviteTypes';
import { API_BASE_URL } from '../../../lib/api';

export const feuilleActiviteService = {
    async getModelActivites(): Promise<ModelActivite[]> {
        const response = await fetch(`${API_BASE_URL}/modeleactivite`);
        if (!response.ok) throw new Error('Erreur lors de la récupération des modèles d\'activité');
        return response.json();
    },

    async createModelActivite(modeleData: CreateModelActiviteData): Promise<boolean> {
        const response = await fetch(`${API_BASE_URL}/modeleactivite`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(modeleData),
        });

        if (!response.ok) {
            throw new Error('Erreur lors de la création du modèle d\'activité');
        }
        return true;
    },

    async updateModelActivite(id: number, modeleData: UpdateModelActiviteData): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/modeleactivite/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(modeleData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la mise à jour du modèle d\'activité');
        }
    },

    async deleteModelActivite(id: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/modeleactivite/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la suppression du modèle d\'activité');
        }
    }
};