import type { Salarie, CreateSalarieData, UpdateSalarieData } from '../../../types/structure/salarie/salarieTypes';
import type { Population } from '../../../types/structure/population/populationTypes';
import type { ModelActivite } from '../../../types/structure/feuilleactivite/feuilleActiviteTypes';
import { API_BASE_URL } from '../../../lib/api';

export const salarieService = {
    async getSalaries(): Promise<Salarie[]> {
        const response = await fetch(`${API_BASE_URL}/salarie`);
        if (!response.ok) throw new Error('Erreur lors de la récupération des salariés');
        return response.json();
    },

    async getSalarie(id: number): Promise<Salarie> {
        const response = await fetch(`${API_BASE_URL}/salarie/${id}`);
        if (!response.ok) throw new Error('Erreur lors de la récupération du salarié');
        return response.json();
    },

    async createSalarie(salarieData: CreateSalarieData): Promise<boolean> {
        const response = await fetch(`${API_BASE_URL}/salarie`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(salarieData),
        });

        if (!response.ok) {
            throw new Error('Erreur lors de la création du salarié');
        }
        return true;
    },

    async updateSalarie(id: number, salarieData: UpdateSalarieData): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/salarie/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(salarieData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la mise à jour du salarié');
        }
    },

    async deleteSalarie(id: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/salarie/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la suppression du salarié');
        }
    },
    async getPopulations(): Promise<Population[]> {
        const response = await fetch(`${API_BASE_URL}/populations`);
        if (!response.ok) throw new Error('Erreur lors de la récupération des populations');
        return response.json();
    },

    // Modèles d'activité
    async getModelActivites(): Promise<ModelActivite[]> {
        const response = await fetch(`${API_BASE_URL}/model-activites`);
        if (!response.ok) throw new Error('Erreur lors de la récupération des modèles d\'activité');
        return response.json();
    },
};