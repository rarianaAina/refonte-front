import type {
    ContenuMail,
    CreateContenuMailData,
    UpdateContenuMailData
} from '../../../../types/structure/validation/contenumail/contenuMailTypes';
import { API_BASE_URL, parseResponse } from '../../../../lib/api';

export const contenuMailService = {
    // Récupérer tous les contenus mail
    async getContenusMail(): Promise<ContenuMail[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/contenu_mail`);
            if (!response.ok) throw new Error('Erreur lors du chargement des contenus mail');
            return await response.json();
        } catch (error) {
            console.error('Erreur service:', error);
            throw error;
        }
    },

    // Créer un nouveau contenu mail
    async createContenuMail(data: CreateContenuMailData): Promise<boolean> {
        try {
            console.log('🔍 Données envoyées pour création:', JSON.stringify(data, null, 2));

            const response = await fetch(`${API_BASE_URL}/contenu_mail`, {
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

            console.log('✅ Contenu mail créé avec succès');
            return true;
        } catch (error) {
            console.error('❌ Erreur complète:', error);
            throw error;
        }
    },

    // Modifier un contenu mail
    async updateContenuMail(id: number, data: UpdateContenuMailData): Promise<boolean> {
        try {
            console.log('🔍 Données envoyées pour modification:', JSON.stringify(data, null, 2));

            const response = await fetch(`${API_BASE_URL}/contenu_mail/${id}`, {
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

            console.log('✅ Contenu mail modifié avec succès');
            return true;
        } catch (error) {
            console.error('❌ Erreur complète:', error);
            throw error;
        }
    },

    // Supprimer un contenu mail
    async deleteContenuMail(id: number): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/contenu_mail/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Erreur ${response.status}: ${errorText}`);
            }

            console.log('✅ Contenu mail supprimé avec succès');
            return true;
        } catch (error) {
            console.error('❌ Erreur suppression:', error);
            throw error;
        }
    },

    // Récupérer un contenu mail par ID d'étape
    async getContenuMailByEtape(idEtape: number): Promise<ContenuMail | null> {
        try {
            const response = await fetch(`${API_BASE_URL}/contenu_mail/etape/${idEtape}`);
            if (!response.ok) return null;
            return await response.json();
        } catch (error) {
            console.error('Erreur récupération par étape:', error);
            return null;
        }
    }
};