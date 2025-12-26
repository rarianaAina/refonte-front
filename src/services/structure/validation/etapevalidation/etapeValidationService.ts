import type { EtapeValidation, CreateEtapeValidationData, UpdateEtapeValidationData } from '../../../../types/structure/validation/etapevalidation/etapeValidationTypes';
import { API_BASE_URL } from '../../../../lib/api';

export const etapeValidationService = {
    async getEtapesValidation(): Promise<EtapeValidation[]> {
        const response = await fetch(`${API_BASE_URL}/etape`);
        console.log("Reponse ", response);
        if (!response.ok) throw new Error('Erreur lors de la récupération des étapes de validation');
        return response.json();
    },

    async createEtapeValidation(etapeData: CreateEtapeValidationData): Promise<boolean> {
        const response = await fetch(`${API_BASE_URL}/etape`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(etapeData),
        });

        if (!response.ok) {
            throw new Error('Erreur lors de la création de l\'étape de validation');
        }
        return true;
    },

    async updateEtapeValidation(id: number, etapeData: UpdateEtapeValidationData): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/etape/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(etapeData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la mise à jour de l\'étape de validation');
        }
    },

    async deleteEtapeValidation(id: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/etape/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la suppression de l\'étape de validation');
        }
    }
};