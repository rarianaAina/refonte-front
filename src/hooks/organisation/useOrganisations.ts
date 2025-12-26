import { useState, useEffect } from 'react';
import type { Organisation, CreateOrganisationData, UpdateOrganisationData } from '../../types/organisation/organisationTypes';
import { organisationService } from '../../services/organisation/organisationService';

export const useOrganisations = () => {
    const [organisations, setOrganisations] = useState<Organisation[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Charger les organisations
    const loadOrganisations = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await organisationService.getOrganisations();
            console.log('Organisations chargées:', data);
            setOrganisations(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    // Créer une nouvelle organisation
    const createOrganisation = async (organisationData: CreateOrganisationData): Promise<boolean> => {
        try {
            setError(null);
            const success = await organisationService.createOrganisation(organisationData);
            if (success) {
                await loadOrganisations();
            }
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création');
            return false;
        }
    };

    // Modifier une organisation
    const updateOrganisation = async (id: number, organisationData: UpdateOrganisationData): Promise<boolean> => {
        try {
            setError(null);
            console.log(organisationData);
            await organisationService.updateOrganisation(id, organisationData);
            await loadOrganisations();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification');
            return false;
        }
    };

    // Supprimer une organisation
    const deleteOrganisation = async (id: number): Promise<boolean> => {
        try {
            setError(null);
            await organisationService.deleteOrganisation(id);
            await loadOrganisations();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
            return false;
        }
    };

    useEffect(() => {
        loadOrganisations();
    }, []);

    return {
        organisations,
        loading,
        error,
        createOrganisation,
        updateOrganisation,
        deleteOrganisation,
        refreshOrganisations: loadOrganisations
    };
};