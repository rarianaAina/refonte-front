import type { PlageHoraire, CreatePlageHoraireData } from '../../../types/structure/plagehoraire/plageHoraireTypes';
import { API_BASE_URL } from '../../../lib/api';

export const plageHoraireService = {
    async getPlagesHoraire(): Promise<PlageHoraire[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/plage-horaire`);
            if (!response.ok) throw new Error('Erreur lors du chargement');
            return await response.json();
        } catch (error) {
            console.error('Erreur service:', error);
            throw error;
        }
    },

    async createPlageHoraire(data: CreatePlageHoraireData): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/plage-horaire`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
            return response.ok;
        } catch (error) {
            console.error('Erreur création:', error);
            throw error;
        }
    },

    async deletePlageHoraire(id: number): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/plage-horaire/${id}`, {
                method: 'DELETE',
            });
            return response.ok;
        } catch (error) {
            console.error('Erreur suppression:', error);
            throw error;
        }
    },

    async updatePlageHoraire(id: number, data: CreatePlageHoraireData): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/plage-horaire/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
            return response.ok;
        }
        catch (error) {
            console.error('Erreur modification:', error);
            throw error;
        }
    }
};