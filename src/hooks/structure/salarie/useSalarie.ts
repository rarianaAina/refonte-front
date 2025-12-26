import { useState, useEffect } from 'react';
import type { Salarie, CreateSalarieData, UpdateSalarieData } from '../../../types/structure/salarie/salarieTypes';
import { salarieService } from '../../../services/structure/salarie/salarieService';

export const useSalaries = () => {
    const [salaries, setSalaries] = useState<Salarie[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadSalaries = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await salarieService.getSalaries();
            setSalaries(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue lors du chargement des salariés');
        } finally {
            setLoading(false);
        }
    };

    const createSalarie = async (salarieData: CreateSalarieData): Promise<boolean> => {
        try {
            setError(null);
            const success = await salarieService.createSalarie(salarieData);
            if (success) {
                await loadSalaries();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création du salarié');
            return false;
        }
    };

    const updateSalarie = async (id: number, salarieData: UpdateSalarieData): Promise<boolean> => {
        try {
            setError(null);
            await salarieService.updateSalarie(id, salarieData);
            await loadSalaries();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification du salarié');
            return false;
        }
    };

    const deleteSalarie = async (id: number): Promise<boolean> => {
        try {
            setError(null);
            await salarieService.deleteSalarie(id);
            await loadSalaries();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression du salarié');
            return false;
        }
    };

    useEffect(() => {
        loadSalaries();
    }, []);

    return {
        salaries,
        loading,
        error,
        createSalarie,
        updateSalarie,
        deleteSalarie,
        refreshSalaries: loadSalaries
    };
};