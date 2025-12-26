import type { JourFerie, CreateJourFerieData, UpdateJourFerieData } from '../../../types/structure/jourferie/jourFerieTypes';
import { API_BASE_URL } from '../../../lib/api';

export const jourFerieService = {
    // Récupérer tous les jours fériés
    async getJoursFeries(): Promise<JourFerie[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/ferie`);
            if (!response.ok) throw new Error('Erreur lors du chargement des jours fériés');
            return await response.json();
        } catch (error) {
            console.error('Erreur service:', error);
            throw error;
        }
    },

    // Créer un nouveau jour férié
    async createJourFerie(data: CreateJourFerieData): Promise<boolean> {
        try {
            console.log('🔍 Données envoyées pour création:', JSON.stringify(data, null, 2));

            const response = await fetch(`${API_BASE_URL}/ferie`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('❌ Erreur API:', errorText);
                throw new Error(`Erreur ${response.status}: ${errorText}`);
            }

            console.log('✅ Jour férié créé avec succès');
            return true;
        } catch (error) {
            console.error('❌ Erreur complète:', error);
            throw error;
        }
    },

    // Modifier un jour férié
    async updateJourFerie(id: number, data: UpdateJourFerieData): Promise<boolean> {
        try {
            console.log('🔍 Données envoyées pour modification:', JSON.stringify(data, null, 2));

            const response = await fetch(`${API_BASE_URL}/ferie/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('❌ Erreur API:', errorText);
                throw new Error(`Erreur ${response.status}: ${errorText}`);
            }

            console.log('✅ Jour férié modifié avec succès');
            return true;
        } catch (error) {
            console.error('❌ Erreur complète:', error);
            throw error;
        }
    },

    // Supprimer un jour férié
    async deleteJourFerie(id: number): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/ferie/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Erreur ${response.status}: ${errorText}`);
            }

            console.log('✅ Jour férié supprimé avec succès');
            return true;
        } catch (error) {
            console.error('❌ Erreur suppression:', error);
            throw error;
        }
    },

    // Récupérer les jours fériés par année
    async getJoursFeriesByYear(annee: number): Promise<JourFerie[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/ferie/annee/${annee}`);
            if (!response.ok) throw new Error('Erreur lors du chargement');
            return await response.json();
        } catch (error) {
            console.error('Erreur service:', error);
            throw error;
        }
    }
};