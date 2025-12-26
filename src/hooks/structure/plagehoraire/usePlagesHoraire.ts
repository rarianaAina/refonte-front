import { useState, useEffect } from 'react';
import type { PlageHoraire, CreatePlageHoraireData } from '../../../types/structure/plagehoraire/plageHoraireTypes';
import { plageHoraireService } from '../../../services/structure/plagehoraire/plageHoraireService';

export const usePlagesHoraire = () => {
    const [plages, setPlages] = useState<PlageHoraire[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadPlages = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await plageHoraireService.getPlagesHoraire();
            setPlages(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    const createPlage = async (plageData: CreatePlageHoraireData): Promise<boolean> => {
        try {
            setError(null);
            const success = await plageHoraireService.createPlageHoraire(plageData);
            if (success) {
                await loadPlages();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création');
            return false;
        }
    };

    const updatePlage = async (id: number, plageData: CreatePlageHoraireData): Promise<boolean> => {
        try {
            setError(null);
            const success = await plageHoraireService.updatePlageHoraire(id, plageData);
            if (success) {
                await loadPlages();
            }
            return success;
        }
        catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification');
            return false;
        }
    };
    const deletePlage = async (id: number): Promise<boolean> => {
        try {
            setError(null);
            const success = await plageHoraireService.deletePlageHoraire(id);
            if (success) {
                await loadPlages();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
            return false;
        }
    };

    useEffect(() => {
        loadPlages();
    }, []);

    return {
        plages,
        loading,
        error,
        createPlage,
        updatePlage,
        deletePlage,
        refreshPlages: loadPlages
    };
};