import { useState, useEffect } from 'react';
import type { Evenement, CreateEvenementData, UpdateEvenementData } from '../../../types/structure/reglecalcul/evenementTypes';
import { evenementService } from '../../../services/structure/reglecalcul/evenementService';

export const useEvenements = () => {
    const [evenements, setEvenements] = useState<Evenement[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadEvenements = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await evenementService.getEvenements();
            setEvenements(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue lors du chargement des événements');
        } finally {
            setLoading(false);
        }
    };

    const createEvenement = async (evenementData: CreateEvenementData): Promise<boolean> => {
        try {
            setError(null);
            const success = await evenementService.createEvenement(evenementData);
            if (success) {
                await loadEvenements();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création de l\'événement');
            return false;
        }
    };

    const updateEvenement = async (id: number, evenementData: UpdateEvenementData): Promise<boolean> => {
        try {
            setError(null);
            await evenementService.updateEvenement(id, evenementData);
            await loadEvenements();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification de l\'événement');
            return false;
        }
    };

    const deleteEvenement = async (id: number): Promise<boolean> => {
        try {
            setError(null);
            await evenementService.deleteEvenement(id);
            await loadEvenements();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression de l\'événement');
            return false;
        }
    };

    useEffect(() => {
        loadEvenements();
    }, []);

    return {
        evenements,
        loading,
        error,
        createEvenement,
        updateEvenement,
        deleteEvenement,
        refreshEvenements: loadEvenements
    };
};