import { useState, useEffect } from 'react';
import type { Sanction, CreateSanctionData, UpdateSanctionData } from '../../../types/structure/sanction/sanctionTypes';
import { sanctionService } from '../../../services/structure/sanction/sanctionService';

export const useSanctions = () => {
    const [sanctions, setSanctions] = useState<Sanction[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadSanctions = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await sanctionService.getSanctions();
            setSanctions(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue lors du chargement des sanctions');
        } finally {
            setLoading(false);
        }
    };

    const createSanction = async (sanctionData: CreateSanctionData): Promise<boolean> => {
        try {
            setError(null);
            console.log("Données sanction: ", sanctionData);
            const success = await sanctionService.createSanction(sanctionData);
            if (success) {
                await loadSanctions();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création de la sanction');
            return false;
        }
    };

    const updateSanction = async (id: number, sanctionData: UpdateSanctionData): Promise<boolean> => {
        try {
            setError(null);
            console.log("Donnée pour update ", sanctionData);
            await sanctionService.updateSanction(id, sanctionData);
            await loadSanctions();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification de la sanction');
            return false;
        }
    };

    const deleteSanction = async (id: number): Promise<boolean> => {
        try {
            setError(null);
            await sanctionService.deleteSanction(id);
            await loadSanctions();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression de la sanction');
            return false;
        }
    };

    useEffect(() => {
        loadSanctions();
    }, []);

    return {
        sanctions,
        loading,
        error,
        createSanction,
        updateSanction,
        deleteSanction,
        refreshSanctions: loadSanctions
    };
};