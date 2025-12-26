import type { Population, CreatePopulationData } from '../../../types/structure/population/populationTypes';
import { API_BASE_URL, parseResponse } from '../../../lib/api';

export const populationService = {
    // Récupérer toutes les catégories
    async getPopulations(): Promise<Population[]> {
        const response = await fetch(`${API_BASE_URL}/population`);
        if (!response.ok) {
            throw new Error('Erreur lors de la récupération des populations');
        }
        return response.json();
    },

    // Créer une nouvelle population
    async createPopulation(populationData: CreatePopulationData): Promise<boolean> {
        const response = await fetch(`${API_BASE_URL}/population`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(populationData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la création de la population');
        }
        return true;
    },


    // Mettre à jour une population
    async updatePopulation(id: number, populationData: CreatePopulationData): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/population/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(populationData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la mise à jour de la population');
        }
    },

    // Supprimer une population
    async deletePopulation(id: string): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/population/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la suppression de la population');
        }
    }
};