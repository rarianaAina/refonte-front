import type { TypeSanction, CreateTypeSanctionData, UpdateTypeSanctionData } from '../../../../types/structure/typesanction/typeSanctionTypes';
import { API_BASE_URL } from '../../../../lib/api';

export const typeSanctionService = {
    async getTypeSanctions(): Promise<TypeSanction[]> {
        const response = await fetch(`${API_BASE_URL}/type_sanction`);
        if (!response.ok) throw new Error('Erreur lors de la récupération des typeSanctions');
        return response.json();
    },

    async createTypeSanction(typeSanctionData: CreateTypeSanctionData): Promise<boolean> {
        const response = await fetch(`${API_BASE_URL}/type_sanction`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(typeSanctionData),
        });

        if (!response.ok) {
            throw new Error('Erreur lors de la création de la typeSanction');
        }
        return true;
    },

    async updateTypeSanction(id: number, typeSanctionData: UpdateTypeSanctionData): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/type_sanction/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(typeSanctionData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la mise à jour de la typeSanction');
        }
    },

    async deleteTypeSanction(id: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/type_sanction/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la suppression de la typeSanction');
        }
    }
};