import { useState, useEffect } from 'react';
import type { NatureCongeConfig, CreateNatureCongeConfig } from '../../../../types/natureconge/natureCongeTypes';
import { natureCongeService } from '../../../../services/natureconge/natureCongeService';

export const useNatureEvenement = () => {
    const [natures, setNatures] = useState<NatureCongeConfig[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadNatures = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await natureCongeService.getNature();
            setNatures(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue lors du chargement des natures de congé');
        } finally {
            setLoading(false);
        }
    };

    // ... le reste reste identique
    const createNature = async (natureData: CreateNatureCongeConfig): Promise<boolean> => {
        try {
            setError(null);
            const success = await natureCongeService.createNature(natureData);
            if (success) {
                await loadNatures();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création de la nature de congé');
            return false;
        }
    };

    const updateNature = async (id: number, natureData: CreateNatureCongeConfig): Promise<boolean> => {
        try {
            setError(null);
            await natureCongeService.updateNature(id, natureData);
            await loadNatures();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification de la nature de congé');
            return false;
        }
    };

    const deleteNature = async (id: number): Promise<boolean> => {
        try {
            setError(null);
            await natureCongeService.deleteNature(id);
            await loadNatures();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression de la nature de congé');
            return false;
        }
    };

    useEffect(() => {
        loadNatures();
    }, []);

    return {
        natures,
        loading,
        error,
        createNature,
        updateNature,
        deleteNature,
        refreshNatures: loadNatures
    };
};