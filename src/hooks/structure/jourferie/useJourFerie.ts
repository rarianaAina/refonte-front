import { useState, useEffect } from 'react';
import type { JourFerie, CreateJourFerieData, UpdateJourFerieData } from '../../../types/structure/jourferie/jourFerieTypes';
import { jourFerieService } from '../../../services/structure/jourferie/jourFerieService';

export const useJourFerie = () => {
    const [joursFeries, setJoursFeries] = useState<JourFerie[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [saving, setSaving] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // Charger les jours fériés
    const loadJoursFeries = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await jourFerieService.getJoursFeries();
            setJoursFeries(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    // Créer un nouveau jour férié
    const createJourFerie = async (data: CreateJourFerieData): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            const success = await jourFerieService.createJourFerie(data);
            if (success) {
                await loadJoursFeries();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création');
            return false;
        } finally {
            setSaving(false);
        }
    };

    // Modifier un jour férié
    const updateJourFerie = async (id: number, data: UpdateJourFerieData): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            const success = await jourFerieService.updateJourFerie(id, data);
            if (success) {
                await loadJoursFeries();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification');
            return false;
        } finally {
            setSaving(false);
        }
    };

    // Supprimer un jour férié
    const deleteJourFerie = async (id: number): Promise<boolean> => {
        try {
            setError(null);
            const success = await jourFerieService.deleteJourFerie(id);
            if (success) {
                await loadJoursFeries();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
            return false;
        }
    };

    useEffect(() => {
        loadJoursFeries();
    }, []);

    return {
        joursFeries,
        loading,
        saving,
        error,
        createJourFerie,
        updateJourFerie,
        deleteJourFerie,
        refreshJoursFeries: loadJoursFeries
    };
};