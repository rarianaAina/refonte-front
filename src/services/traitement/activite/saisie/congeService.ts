import type { Conge, CreateCongeData, UpdateCongeData } from '../../../../types/traitement/activite/saisie/congeTypes';
import { API_BASE_URL } from '../../../../lib/api';

export const congeService = {
    async getConges(): Promise<Conge[]> {
        const response = await fetch(`${API_BASE_URL}/conge`);
        if (!response.ok) throw new Error('Erreur lors de la récupération des congés');
        return response.json();
    },

    async getConge(id: number): Promise<Conge> {
        const response = await fetch(`${API_BASE_URL}/conge/${id}`);
        if (!response.ok) throw new Error('Erreur lors de la récupération du congé');
        return response.json();
    },

    async createConge(congeData: CreateCongeData): Promise<Conge> {
        const formData = new FormData();

        // Ajouter les données texte
        Object.entries(congeData).forEach(([key, value]) => {
            if (key !== 'pieceJointe' && value !== null && value !== undefined) {
                formData.append(key, value.toString());
            }
        });

        // Ajouter le fichier si présent
        if (congeData.pieceJointe) {
            formData.append('pieceJointe', congeData.pieceJointe);
        }

        const response = await fetch(`${API_BASE_URL}/conge`, {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            throw new Error('Erreur lors de la création du congé');
        }
        return response.json();
    },

    async updateConge(id: number, congeData: UpdateCongeData): Promise<Conge> {
        const formData = new FormData();

        // Ajouter les données texte
        Object.entries(congeData).forEach(([key, value]) => {
            if (key !== 'pieceJointe' && value !== null && value !== undefined) {
                formData.append(key, value.toString());
            }
        });

        // Ajouter le fichier si présent
        if (congeData.pieceJointe) {
            formData.append('pieceJointe', congeData.pieceJointe);
        }

        const response = await fetch(`${API_BASE_URL}/conge/${id}`, {
            method: 'PUT',
            body: formData,
        });

        if (!response.ok) {
            throw new Error('Erreur lors de la mise à jour du congé');
        }
        return response.json();
    },

    async deleteConge(id: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/conge/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la suppression du congé');
        }
    },

    async getSolde(matricule: string): Promise<{ solde: number; fonction: string; etablissement: string }> {
        const response = await fetch(`${API_BASE_URL}/employe/${matricule}/solde`);
        if (!response.ok) throw new Error('Erreur lors de la récupération du solde');
        return response.json();
    }
};