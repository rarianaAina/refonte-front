import { useState, useEffect } from 'react';
import type { Departement, CreateDepartementData, UpdateDepartementData } from '../../../types/structure/organisation/organisationTypes';
import { departementService } from '../../../services/structure/organisation/departementService';

export const useDepartement = () => {
    const [departements, setDepartements] = useState<Departement[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [saving, setSaving] = useState<boolean>(false);

    const loadDepartements = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await departementService.getDepartements();
            setDepartements(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    const createDepartement = async (departementData: CreateDepartementData): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            console.log('Données envoyées pour création :', departementData);
            const success = await departementService.createDepartement(departementData);

            if (success) {
                await loadDepartements();
            }
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création');
            return false;
        } finally {
            setSaving(false);
        }
    };

    const updateDepartement = async (id: number, departementData: UpdateDepartementData): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            await departementService.updateDepartement(id, departementData);
            await loadDepartements();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification');
            return false;
        } finally {
            setSaving(false);
        }
    };

    const deleteDepartement = async (id: string): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            await departementService.deleteDepartement(id);
            await loadDepartements();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
            return false;
        } finally {
            setSaving(false);
        }
    };

    useEffect(() => {
        loadDepartements();
    }, []);

    return {
        departements,
        loading,
        error,
        saving,
        createDepartement,
        updateDepartement,
        deleteDepartement,
        refreshDepartements: loadDepartements
    };
};