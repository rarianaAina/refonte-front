import type { NatureCongeConfig, CreateNatureCongeConfig } from '../../types/natureconge/natureCongeTypes';
import { API_BASE_URL } from '../../lib/api';

export const natureCongeService = {
    async getNature(): Promise<NatureCongeConfig> {
        const response = await fetch(`${API_BASE_URL}/nature`);
        if (!response.ok) throw new Error('Erreur lors de la récupération des paramètres email');
        return response.json();
    },

    //creer une nouvelle nature de congé
    async createNature(natureData: CreateNatureCongeConfig): Promise<boolean> {
        const response = await fetch(`${API_BASE_URL}/nature`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(natureData),
        });

        if (!response.ok) {
            throw new Error('Erreur lors de la création de la nature de congé');
        }
        return true;
    },

    //mettre à jour une nature de congé
    async updateNature(id: number, natureData: CreateNatureCongeConfig): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/nature/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(natureData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la mise à jour de la nature de congé');
        }
    },

    //supprimer une nature de congé
    async deleteNature(id: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/nature/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la suppression de la nature de congé');
        }
    }
};