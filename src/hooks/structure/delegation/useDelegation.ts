import { useState, useEffect } from 'react';
import type {
    Delegation,
    CreateDelegationData,
    UpdateDelegationData,
    Valideur,
    Salarie,
    Departement
} from '../../../types/structure/delegation/delegationTypes';
import { delegationService } from '../../../services/structure/delegation/delegationService';

export const useDelegation = () => {
    const [delegations, setDelegations] = useState<Delegation[]>([]);
    const [valideurs, setValideurs] = useState<Valideur[]>([]);
    const [salaries, setSalaries] = useState<Salarie[]>([]);
    const [departements, setDepartements] = useState<Departement[]>([]);

    const [loading, setLoading] = useState<boolean>(true);
    const [loadingData, setLoadingData] = useState<boolean>(true);
    const [saving, setSaving] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // Charger toutes les données nécessaires
    const loadAllData = async () => {
        try {
            setLoadingData(true);
            setError(null);

            // Charger toutes les données en parallèle
            const [delegationsData, valideursData, salariesData, departementsData] = await Promise.all([
                delegationService.getDelegations(),
                delegationService.getValideurs(),
                delegationService.getSalaries(),
                delegationService.getDepartements()
            ]);

            setDelegations(delegationsData);
            setValideurs(valideursData);
            setSalaries(salariesData);
            setDepartements(departementsData);

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        } finally {
            setLoadingData(false);
            setLoading(false);
        }
    };

    // Charger seulement les délégations (pour les rafraîchissements)
    const loadDelegations = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await delegationService.getDelegations();
            setDelegations(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors du chargement');
        } finally {
            setLoading(false);
        }
    };

    // Créer une nouvelle délégation
    const createDelegation = async (data: CreateDelegationData): Promise<Delegation | null> => {
        try {
            setSaving(true);
            setError(null);
            const createdDelegation = await delegationService.createDelegation(data);
            await loadDelegations();
            return createdDelegation;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création');
            return null;
        } finally {
            setSaving(false);
        }
    };

    // Modifier une délégation
    const updateDelegation = async (id: number, data: UpdateDelegationData): Promise<Delegation | null> => {
        try {
            setSaving(true);
            setError(null);
            const updatedDelegation = await delegationService.updateDelegation(id, data);
            await loadDelegations();
            return updatedDelegation;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification');
            return null;
        } finally {
            setSaving(false);
        }
    };

    // Supprimer une délégation
    const deleteDelegation = async (id: number): Promise<boolean> => {
        try {
            setError(null);
            const success = await delegationService.deleteDelegation(id);
            if (success) {
                await loadDelegations();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
            return false;
        }
    };

    // Toggle le statut d'une délégation
    const toggleDelegationStatus = async (id: number, currentStatus: number): Promise<boolean> => {
        try {
            const newStatus = currentStatus === 1 ? 0 : 1;
            const result = await updateDelegation(id, { actif: newStatus });
            return result !== null;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors du changement de statut');
            return false;
        }
    };

    // Obtenir le nom complet d'une délégation (avec fallback)
    const getDelegationDisplayName = (delegation: Delegation): {
        delegue: string;
        cedant: string;
        etape: string;
    } => {
        // Pour le délégué
        const delegue = salaries.find(s => s.idSalarie === delegation.idSalarieDelegue);
        const delegueDisplay = delegation.nomDelegue ||
            (delegue ? `${delegue.nom} ${delegue.prenom}` : `Salarié ${delegation.idSalarieDelegue}`);

        // Pour le cédant
        const cedant = salaries.find(s => s.idSalarie === delegation.idSalarieCedant);
        const cedantDisplay = delegation.nomCedant ||
            (cedant ? `${cedant.nom} ${cedant.prenom}` : `Salarié ${delegation.idSalarieCedant}`);

        // Pour l'étape
        const etapeDisplay = delegation.nomEtape || `Étape ${delegation.idEtape}`;

        return {
            delegue: delegueDisplay,
            cedant: cedantDisplay,
            etape: etapeDisplay
        };
    };

    useEffect(() => {
        loadAllData();
    }, []);

    return {
        // Données
        delegations,
        valideurs,
        salaries,
        departements,

        // États
        loading,
        loadingData,
        saving,
        error,

        // Méthodes
        createDelegation,
        updateDelegation,
        deleteDelegation,
        toggleDelegationStatus,
        getDelegationDisplayName,
        refreshDelegations: loadDelegations,
        refreshAllData: loadAllData
    };
};