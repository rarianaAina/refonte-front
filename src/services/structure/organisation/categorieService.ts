import type { Categorie, CreateCategorieData } from '../../../types/structure/organisation/organisationTypes';
import { API_BASE_URL, parseResponse } from '../../../lib/api';

export const categorieService = {
    // Récupérer toutes les catégories
    async getCategories(): Promise<Categorie[]> {
        const response = await fetch(`${API_BASE_URL}/categorie`);
        if (!response.ok) {
            throw new Error('Erreur lors de la récupération des catégories');
        }
        return response.json();
    },

    // Créer une nouvelle catégorie
    async createCategorie(categorieData: CreateCategorieData): Promise<boolean> {
        const response = await fetch(`${API_BASE_URL}/categorie`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(categorieData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la création de la catégorie');
        }
        return true;
    },


    // Mettre à jour une catégorie
    async updateCategorie(id: number, categorieData: CreateCategorieData): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/categorie/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(categorieData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la mise à jour de la catégorie');
        }
    },

    // Supprimer une catégorie
    async deleteCategorie(id: string): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/categorie/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la suppression de la catégorie');
        }
    }
};