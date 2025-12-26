import { useState, useEffect } from 'react';
import type { TypeSemaine, CreateTypeSemaineData, UpdateTypeSemaineData } from '../../../types/structure/typesemaine/typeSemaineTypes';
import { typeSemaineService } from '../../../services/structure/typesemaine/typeSemaineService';

export const useTypesSemaine = () => {
    const [typesSemaine, setTypesSemaine] = useState<TypeSemaine[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadTypesSemaine = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await typeSemaineService.getTypesSemaine();
            setTypesSemaine(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    const createTypeSemaine = async (typeData: CreateTypeSemaineData): Promise<boolean> => {
        try {
            setError(null);
            const success = await typeSemaineService.createTypeSemaine(typeData);
            if (success) {
                await loadTypesSemaine();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création');
            return false;
        }
    };

    const updateTypeSemaine = async (id: number, typeData: UpdateTypeSemaineData): Promise<boolean> => {
        try {
            setError(null);
            const success = await typeSemaineService.updateTypeSemaine(id, typeData);
            if (success) {
                await loadTypesSemaine();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification');
            return false;
        }
    };

    const deleteTypeSemaine = async (id: number): Promise<boolean> => {
        try {
            setError(null);
            const success = await typeSemaineService.deleteTypeSemaine(id);
            if (success) {
                await loadTypesSemaine();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
            return false;
        }
    };

    useEffect(() => {
        loadTypesSemaine();
    }, []);

    return {
        typesSemaine,
        loading,
        error,
        createTypeSemaine,
        updateTypeSemaine,
        deleteTypeSemaine,
        refreshTypesSemaine: loadTypesSemaine
    };
};