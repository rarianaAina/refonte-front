import type { Groupe, CreateGroupeData, UpdateGroupeData } from '../../../types/structure/groupeevenement/groupeEvenementTypes';
import { API_BASE_URL } from '../../../lib/api';

export const groupeService = {
    async getGroupes(): Promise<Groupe[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/group-abs`);
            if (!response.ok) throw new Error('Erreur lors du chargement des groupes');
            return await response.json();
        } catch (error) {
            console.error('Erreur service groupes:', error);
            throw error;
        }
    },

    async createGroupe(data: CreateGroupeData): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/group-abs`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
            return response.ok;
        } catch (error) {
            console.error('Erreur création groupe:', error);
            throw error;
        }
    },

    async updateGroupe(idGroupAbs: number, data: UpdateGroupeData): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/group-abs/${idGroupAbs}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
            return response.ok;
        } catch (error) {
            console.error('Erreur modification groupe:', error);
            throw error;
        }
    },

    async deleteGroupe(idGroupAbs: number): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/group-abs/${idGroupAbs}`, {
                method: 'DELETE',
            });
            return response.ok;
        } catch (error) {
            console.error('Erreur suppression groupe:', error);
            throw error;
        }
    }
};