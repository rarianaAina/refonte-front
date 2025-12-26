import type { TypeSemaine, CreateTypeSemaineData, UpdateTypeSemaineData } from '../../../types/structure/typesemaine/typeSemaineTypes';
import { API_BASE_URL } from '../../../lib/api';

export const typeSemaineService = {
    async getTypesSemaine(): Promise<TypeSemaine[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/regle`);
            if (!response.ok) throw new Error('Erreur lors du chargement');
            return await response.json();
        } catch (error) {
            console.error('Erreur service:', error);
            throw error;
        }
    },

    async createTypeSemaine(data: CreateTypeSemaineData): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/regle`, {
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

    async updateTypeSemaine(id: number, data: UpdateTypeSemaineData): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/regle/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
            return response.ok;
        } catch (error) {
            console.error('Erreur modification:', error);
            throw error;
        }
    },

    async deleteTypeSemaine(id: number): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/regle/${id}`, {
                method: 'DELETE',
            });
            return response.ok;
        } catch (error) {
            console.error('Erreur suppression:', error);
            throw error;
        }
    }
};