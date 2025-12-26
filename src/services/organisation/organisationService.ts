import type { Organisation, CreateOrganisationData } from '../../types/organisation/organisationTypes';
import { API_BASE_URL, parseResponse } from '../../lib/api';

export const organisationService = {
    // Récupérer toutes les organisations
    async getOrganisations(): Promise<Organisation[]> {
        const response = await fetch(`${API_BASE_URL}/organisation`);
        if (!response.ok) {
            throw new Error('Erreur lors de la récupération des organisations');
        }
        return response.json();
    },

    async createOrganisation(organisationData: CreateOrganisationData): Promise<boolean> {
        console.log('🔍 Données envoyées à l\'API:', JSON.stringify(organisationData, null, 2));

        try {
            const response = await fetch(`${API_BASE_URL}/organisation`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(organisationData),
            });

            console.log('🔍 Status de la réponse:', response.status);

            const result = await parseResponse(response);

            if (!result.success) {
                throw new Error(result.message || 'Erreur lors de la création de l\'organisation');
            }

            console.log('✅ Organisation créée avec succès:', result.message || 'Création réussie');
            return true;

        } catch (error) {
            console.error('❌ Erreur complète:', error);
            throw error;
        }
    },

    // Mettre à jour une organisation
    async updateOrganisation(id: number, organisationData: Partial<Organisation>): Promise<boolean> {
        console.log('🔍 Mise à jour organisation ID:', id);
        console.log('🔍 Données envoyées:', JSON.stringify(organisationData, null, 2));

        try {
            const response = await fetch(`${API_BASE_URL}/organisation/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(organisationData),
            });

            console.log('🔍 Status de la réponse PUT:', response.status);

            const result = await parseResponse(response);

            if (!result.success) {
                throw new Error(result.message || 'Erreur lors de la mise à jour de l\'organisation');
            }

            console.log('✅ Organisation mise à jour avec succès:', result.message || 'Mise à jour réussie');
            return true;

        } catch (error) {
            console.error('❌ Erreur lors de la mise à jour:', error);
            throw error;
        }
    },
    // Créer une nouvelle organisation
    // async createOrganisation(organisationData: CreateOrganisationData): Promise<boolean> {
    //     console.log('🔍 Données envoyées à l\'API:', JSON.stringify(organisationData, null, 2));

    //     try {
    //         const response = await fetch(`${API_BASE_URL}/organisation`, {
    //             method: 'POST',
    //             headers: {
    //                 'Content-Type': 'application/json',
    //             },
    //             body: JSON.stringify(organisationData),
    //         });

    //         console.log('🔍 Status de la réponse:', response.status);

    //         if (!response.ok) {
    //             let errorMessage = `Erreur ${response.status} lors de la création de l'organisation`;

    //             try {
    //                 const errorData = await response.json();
    //                 errorMessage = errorData.message || errorData.title || errorMessage;
    //                 console.error('🔍 Erreur JSON de l\'API:', errorData);
    //             } catch (jsonError) {
    //                 try {
    //                     const errorText = await response.text();
    //                     errorMessage = errorText || errorMessage;
    //                     console.error('🔍 Erreur texte de l\'API:', errorText);
    //                 } catch (textError) {
    //                     console.error('🔍 Impossible de lire le corps de l\'erreur');
    //                 }
    //             }

    //             throw new Error(errorMessage);
    //         }

    //         const responseText = await response.text();
    //         console.log('🔍 Corps de la réponse:', responseText);

    //         if (responseText && responseText.trim() !== '') {
    //             try {
    //                 const result = JSON.parse(responseText);
    //                 console.log('✅ Organisation créée avec succès:', result);
    //                 return true;
    //             } catch (parseError) {
    //                 console.warn('⚠️ Réponse non-JSON mais création réussie (statut 200)');
    //                 return true;
    //             }
    //         } else {
    //             console.log('✅ Organisation créée avec succès (réponse vide)');
    //             return true;
    //         }

    //     } catch (error) {
    //         console.error('❌ Erreur complète:', error);
    //         throw error;
    //     }
    // },

    // // Mettre à jour une organisation
    // async updateOrganisation(id: number, organisationData: Partial<Organisation>): Promise<Organisation> {
    //     const response = await fetch(`${API_BASE_URL}/organisation/${id}`, {
    //         method: 'PUT',
    //         headers: {
    //             'Content-Type': 'application/json',
    //         },
    //         body: JSON.stringify(organisationData),
    //     });
    //     if (!response.ok) {
    //         throw new Error('Erreur lors de la mise à jour de l\'organisation');
    //     }
    //     return response.json();
    // },

    // Supprimer une organisation
    async deleteOrganisation(id: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/organisation/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la suppression de l\'organisation');
        }
    }
};