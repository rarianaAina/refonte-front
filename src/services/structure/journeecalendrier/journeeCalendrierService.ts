import type { JourneeCalendrier, CreateJourneeCalendrierData, UpdateJourneeCalendrierData } from '../../../types/structure/journeecalendrier/journeeCalendrierTypes';
import { API_BASE_URL, parseResponse } from '../../../lib/api';

export const journeeCalendrierService = {
    // Récupérer toutes les journées calendrier
    async getJourneesCalendrier(): Promise<JourneeCalendrier[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/journee`);
            if (!response.ok) throw new Error('Erreur lors du chargement');
            return await response.json();
        } catch (error) {
            console.error('Erreur service:', error);
            throw error;
        }
    },

    async createJourneeCalendrier(data: CreateJourneeCalendrierData): Promise<boolean> {
        console.log('🔍 Données envoyées à l\'API:', JSON.stringify(data, null, 2));

        try {
            const response = await fetch(`${API_BASE_URL}/journee`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            console.log('🔍 Status de la réponse:', response.status);

            if (!response.ok) {
                let errorMessage = `Erreur ${response.status} lors de la création de la journée calendrier`;

                try {
                    const errorData = await response.json();
                    errorMessage = errorData.message || errorData.title || errorMessage;
                    console.error('🔍 Erreur JSON de l\'API:', errorData);
                } catch (jsonError) {
                    try {
                        const errorText = await response.text();
                        errorMessage = errorText || errorMessage;
                        console.error('🔍 Erreur texte de l\'API:', errorText);
                    } catch (textError) {
                        console.error('🔍 Impossible de lire le corps de l\'erreur');
                    }
                }

                throw new Error(errorMessage);
            }

            const responseText = await response.text();
            console.log('🔍 Corps de la réponse:', responseText);

            if (responseText && responseText.trim() !== '') {
                try {
                    const result = JSON.parse(responseText);
                    console.log('✅ Campagne créée avec succès:', result);
                    return true;
                } catch (parseError) {
                    console.warn('⚠️ Réponse non-JSON mais création réussie (statut 200)');
                    return true;
                }
            } else {
                console.log('✅ Campagne créée avec succès (réponse vide)');
                return true;
            }

        } catch (error) {
            console.error('❌ Erreur complète:', error);
            throw error;
        }
    },

    // Modifier une journée calendrier
    async updateJourneeCalendrier(id: number, data: UpdateJourneeCalendrierData): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/journee/${id}`, {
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

    // Supprimer une journée calendrier
    async deleteJourneeCalendrier(id: number): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/journee/${id}`, {
                method: 'DELETE',
            });
            return response.ok;
        } catch (error) {
            console.error('Erreur suppression:', error);
            throw error;
        }
    }
};