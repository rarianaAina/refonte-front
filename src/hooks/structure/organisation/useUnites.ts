import { useState, useEffect } from 'react';
import type { Unite, CreateUniteData, UpdateUniteData } from '../../../types/structure/organisation/organisationTypes';
import { uniteService } from '../../../services/structure/organisation/uniteService';

export const useUnite = () => {
    const [unites, setUnites] = useState<Unite[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [saving, setSaving] = useState<boolean>(false);

    const loadUnites = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await uniteService.getUnites();
            setUnites(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    const createUnite = async (uniteData: CreateUniteData): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            const success = await uniteService.createUnite(uniteData);
            if (success) {
                await loadUnites();
            }
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création');
            return false;
        } finally {
            setSaving(false);
        }
    };

    const updateUnite = async (id: number, uniteData: UpdateUniteData): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            await uniteService.updateUnite(id, uniteData);
            await loadUnites();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification');
            return false;
        } finally {
            setSaving(false);
        }
    };

    const deleteUnite = async (id: string): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            await uniteService.deleteUnite(id);
            await loadUnites();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
            return false;
        } finally {
            setSaving(false);
        }
    };

    useEffect(() => {
        loadUnites();
    }, []);

    return {
        unites,
        loading,
        error,
        saving,
        createUnite,
        updateUnite,
        deleteUnite,
        refreshUnites: loadUnites
    };
};