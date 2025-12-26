import { useState, useEffect } from 'react';
import type { TypeSanction, CreateTypeSanctionData, UpdateTypeSanctionData } from '../../../types/structure/typesanction/typeSanctionTypes';
import { typeSanctionService } from '../../../services/structure/sanction/typesanction/typeSanctionService';

export const useTypeSanctions = () => {
    const [typeSanctions, setTypeSanctions] = useState<TypeSanction[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadTypeSanctions = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await typeSanctionService.getTypeSanctions();
            setTypeSanctions(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue lors du chargement des typeSanctions');
        } finally {
            setLoading(false);
        }
    };

    const createTypeSanction = async (typeSanctionData: CreateTypeSanctionData): Promise<boolean> => {
        try {
            setError(null);
            const success = await typeSanctionService.createTypeSanction(typeSanctionData);
            if (success) {
                await loadTypeSanctions();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création de la typeSanction');
            return false;
        }
    };

    const updateTypeSanction = async (id: number, typeSanctionData: UpdateTypeSanctionData): Promise<boolean> => {
        try {
            setError(null);
            await typeSanctionService.updateTypeSanction(id, typeSanctionData);
            await loadTypeSanctions();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification de la typeSanction');
            return false;
        }
    };

    const deleteTypeSanction = async (id: number): Promise<boolean> => {
        try {
            setError(null);
            await typeSanctionService.deleteTypeSanction(id);
            await loadTypeSanctions();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression de la typeSanction');
            return false;
        }
    };

    useEffect(() => {
        loadTypeSanctions();
    }, []);

    return {
        typeSanctions,
        loading,
        error,
        createTypeSanction,
        updateTypeSanction,
        deleteTypeSanction,
        refreshTypeSanctions: loadTypeSanctions
    };
};