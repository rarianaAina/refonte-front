import type { Sanction, CreateSanctionData, UpdateSanctionData } from '../../../types/structure/sanction/sanctionTypes';
import { API_BASE_URL } from '../../../lib/api';

export const sanctionService = {
    async getSanctions(): Promise<Sanction[]> {
        const response = await fetch(`${API_BASE_URL}/sanction/getSanctionWithType`);
        if (!response.ok) throw new Error('Erreur lors de la récupération des sanctions');
        return response.json();
    },

    async createSanction(sanctionData: CreateSanctionData): Promise<boolean> {
        const response = await fetch(`${API_BASE_URL}/sanction`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(sanctionData),
        });

        if (!response.ok) {
            throw new Error('Erreur lors de la création de la sanction');
        }
        return true;
    },

    async updateSanction(id: number, sanctionData: UpdateSanctionData): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/sanction/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(sanctionData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la mise à jour de la sanction');
        }
    },

    async deleteSanction(id: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/sanction/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la suppression de la sanction');
        }
    }
};