import type { FamilleData, CreateFamilleData, UpdateFamilleData } from '../../types/structure/evenement/familleevenement/familleEvenementTypes';
import { API_BASE_URL } from '../../lib/api';

export const familleNatureCongeService = {
    async getFamilleNature(): Promise<FamilleData[]> { // Changé: FamilleData[] au lieu de FamilleData
        const response = await fetch(`${API_BASE_URL}/famillenature`);
        if (!response.ok) throw new Error('Erreur lors de la récupération des familles'); // Message d'erreur corrigé
        return response.json();
    },

    async createFamille(data: CreateFamilleData): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/famillenature`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
            return response.ok;
        } catch (error) {
            console.error('Erreur création famille:', error);
            throw error;
        }
    },

    async updateFamille(id: number, data: UpdateFamilleData): Promise<boolean> { // Changé: id: number au lieu de code: string
        try {
            const response = await fetch(`${API_BASE_URL}/famillenature/${id}`, { // Changé: ajout de /${id}
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
            return response.ok;
        } catch (error) {
            console.error('Erreur modification famille:', error);
            throw error;
        }
    },

    async deleteFamille(id: number): Promise<boolean> { // Changé: id: number au lieu de code: string
        try {
            const response = await fetch(`${API_BASE_URL}/famillenature/${id}`, {
                method: 'DELETE',
            });
            return response.ok;
        } catch (error) {
            console.error('Erreur suppression famille:', error);
            throw error;
        }
    }
    // async saveEmail(data: CreateEmailConfig): Promise<void> {
    //     const response = await fetch(`${API_BASE_URL}/email/set-email-config`, {
    //         method: 'POST',
    //         headers: { 'Content-Type': 'application/json' },
    //         body: JSON.stringify(data),
    //     });

    //     if (!response.ok) {
    //         // Essayer de récupérer le message d'erreur de l'API
    //         let errorMessage = 'Erreur lors de la sauvegarde des paramètres session';
    //         try {
    //             const errorText = await response.text();
    //             if (errorText) errorMessage = errorText;
    //         } catch {
    //             // Si même le texte ne peut être lu, on garde le message par défaut
    //         }
    //         throw new Error(errorMessage);
    //     }

    //     // Vérifier si la réponse contient du contenu avant de tenter de la parser
    //     const contentType = response.headers.get('content-type');
    //     if (contentType && contentType.includes('application/json')) {
    //         return response.json();
    //     } else {
    //         // Si ce n'est pas du JSON, on retourne simplement void
    //         return;
    //     }
    // }
};