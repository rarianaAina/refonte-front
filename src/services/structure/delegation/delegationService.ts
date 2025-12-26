import type {
    Delegation,
    CreateDelegationData,
    UpdateDelegationData,
    Valideur,
    Salarie,
    Departement
} from '../../../types/structure/delegation/delegationTypes';
import { API_BASE_URL } from '../../../lib/api';

export const delegationService = {
    // Récupérer toutes les délégations
    async getDelegations(): Promise<Delegation[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/delegation`);
            if (!response.ok) throw new Error('Erreur lors du chargement des délégations');
            return await response.json();
        } catch (error) {
            console.error('Erreur service:', error);
            throw error;
        }
    },

    // Créer une nouvelle délégation
    async createDelegation(data: CreateDelegationData): Promise<Delegation> {
        try {
            // Formater les données pour l'API
            const apiData = {
                idDelegation: 0, // L'API s'attend à ce champ
                idSalarieDelegue: data.idSalarieDelegue,
                mailDelegue: data.mailDelegue,
                periodeDebut: data.periodeDebut,
                periodeFin: data.periodeFin,
                idSalarieCedant: data.idSalarieCedant,
                actif: data.actif ?? 1, // Par défaut actif
                idEtape: data.idEtape,
                nomDelegue: data.nomDelegue || null,
                nomCedant: data.nomCedant || null,
                nomEtape: data.nomEtape || null
            };

            console.log('🔍 Données envoyées pour création:', JSON.stringify(apiData, null, 2));

            const response = await fetch(`${API_BASE_URL}/delegation`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(apiData),
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('❌ Erreur API:', errorText);
                throw new Error(`Erreur ${response.status}: ${errorText}`);
            }

            const createdDelegation = await response.json();
            console.log('✅ Délégation créée avec succès:', createdDelegation);
            return createdDelegation;
        } catch (error) {
            console.error('❌ Erreur complète:', error);
            throw error;
        }
    },

    // Modifier une délégation
    async updateDelegation(id: number, data: UpdateDelegationData): Promise<Delegation> {
        try {
            // Préparer les données pour l'update
            const apiData = {
                ...data,
                nomDelegue: data.nomDelegue || null,
                nomCedant: data.nomCedant || null,
                nomEtape: data.nomEtape || null
            };

            console.log('🔍 Données envoyées pour modification:', JSON.stringify(apiData, null, 2));

            const response = await fetch(`${API_BASE_URL}/delegation/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(apiData),
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('❌ Erreur API:', errorText);
                throw new Error(`Erreur ${response.status}: ${errorText}`);
            }

            const updatedDelegation = await response.json();
            console.log('✅ Délégation modifiée avec succès:', updatedDelegation);
            return updatedDelegation;
        } catch (error) {
            console.error('❌ Erreur complète:', error);
            throw error;
        }
    },

    // Supprimer une délégation
    async deleteDelegation(id: number): Promise<boolean> {
        try {
            const response = await fetch(`${API_BASE_URL}/delegation/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Erreur ${response.status}: ${errorText}`);
            }

            console.log('✅ Délégation supprimée avec succès');
            return true;
        } catch (error) {
            console.error('❌ Erreur suppression:', error);
            throw error;
        }
    },

    // Récupérer tous les valideurs
    async getValideurs(): Promise<Valideur[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/salarie`);
            if (!response.ok) throw new Error('Erreur lors du chargement des valideurs');
            return await response.json();
        } catch (error) {
            console.error('Erreur service valideurs:', error);
            throw error;
        }
    },

    // Récupérer tous les salariés
    async getSalaries(): Promise<Salarie[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/salarie`);
            if (!response.ok) throw new Error('Erreur lors du chargement des salariés');
            return await response.json();
        } catch (error) {
            console.error('Erreur service salariés:', error);
            throw error;
        }
    },

    // Récupérer tous les départements
    async getDepartements(): Promise<Departement[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/departement`);
            if (!response.ok) throw new Error('Erreur lors du chargement des départements');
            return await response.json();
        } catch (error) {
            console.error('Erreur service départements:', error);
            throw error;
        }
    },

    // Récupérer les délégations par département
    async getDelegationsByDepartement(idDepartement: number): Promise<Delegation[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/delegation/departement/${idDepartement}`);
            if (!response.ok) throw new Error('Erreur lors du chargement');
            return await response.json();
        } catch (error) {
            console.error('Erreur service:', error);
            throw error;
        }
    },

    // Récupérer les délégations actives par salarié
    async getActiveDelegationsBySalarie(idSalarie: number): Promise<Delegation[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/delegation/salarie/${idSalarie}/actives`);
            if (!response.ok) throw new Error('Erreur lors du chargement');
            return await response.json();
        } catch (error) {
            console.error('Erreur service:', error);
            throw error;
        }
    }
};