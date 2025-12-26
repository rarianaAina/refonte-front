import type { Evenement, CreateEvenementData, UpdateEvenementData } from '../../../types/structure/reglecalcul/evenementTypes';
import { API_BASE_URL } from '../../../lib/api';

export const evenementService = {
    async getEvenements(): Promise<Evenement[]> {
        const response = await fetch(`${API_BASE_URL}/evenement`);
        if (!response.ok) throw new Error('Erreur lors de la récupération des événements');
        return response.json();
    },

    async createEvenement(evenementData: CreateEvenementData): Promise<boolean> {
        const response = await fetch(`${API_BASE_URL}/evenement`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(evenementData),
        });

        if (!response.ok) {
            throw new Error('Erreur lors de la création de l\'événement');
        }
        return true;
    },

    async updateEvenement(id: number, evenementData: UpdateEvenementData): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/evenement/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(evenementData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la mise à jour de l\'événement');
        }
    },

    async deleteEvenement(id: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/evenement/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la suppression de l\'événement');
        }
    }
};