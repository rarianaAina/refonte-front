import type { ProcessusValidation, CreateProcessusValidationData, UpdateProcessusValidationData } from '../../../../types/structure/validation/processusvalidation/processusValidationTypes';
import { API_BASE_URL } from '../../../../lib/api';

export const processusValidationService = {
    async getProcessusValidation(): Promise<ProcessusValidation[]> {
        const response = await fetch(`${API_BASE_URL}/processus`);
        console.log("Réponse API:", response);

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Erreur API:", errorText);
            throw new Error(`Erreur lors de la récupération des processus de validation: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        console.log("Données JSON reçues:", data);
        return data;
    },

    async createProcessusValidation(processusData: CreateProcessusValidationData): Promise<boolean> {
        const response = await fetch(`${API_BASE_URL}/processus`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(processusData),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Erreur création:", errorText);
            throw new Error(`Erreur lors de la création du processus de validation: ${response.status}`);
        }
        return true;
    },

    async updateProcessusValidation(id: number, processusData: UpdateProcessusValidationData): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/processus/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(processusData),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Erreur mise à jour:", errorText);
            throw new Error(`Erreur lors de la mise à jour du processus de validation: ${response.status}`);
        }
    },

    async deleteProcessusValidation(id: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/processus/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Erreur suppression:", errorText);
            throw new Error(`Erreur lors de la suppression du processus de validation: ${response.status}`);
        }
    }
};