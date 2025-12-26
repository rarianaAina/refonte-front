import type { Departement, CreateDepartementData } from '../../../types/structure/organisation/organisationTypes';
import { API_BASE_URL } from '../../../lib/api';

export const departementService = {
    async getDepartements(): Promise<Departement[]> {
        const response = await fetch(`${API_BASE_URL}/departement`);
        if (!response.ok) {
            throw new Error('Erreur lors de la récupération des départements');
        }
        return response.json();
    },

    async createDepartement(departementData: CreateDepartementData): Promise<boolean> {
        const response = await fetch(`${API_BASE_URL}/departement`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(departementData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la création du département');
        }
        return true;
    },

    async updateDepartement(id: number, departementData: CreateDepartementData): Promise<void> {
        console.log(departementData);
        const response = await fetch(`${API_BASE_URL}/departement/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(departementData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la mise à jour du département');
        }
    },

    async deleteDepartement(id: string): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/departement/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la suppression du département');
        }
    }
};