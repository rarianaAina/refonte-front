import { useState, useEffect } from 'react';
import type { Population, CreatePopulationData, UpdatePopulationData } from '../../../types/structure/population/populationTypes';
import { populationService } from '../../../services/structure/population/populationService';

export const usePopulations = () => {
    const [populations, setPopulations] = useState<Population[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [saving, setSaving] = useState<boolean>(false);

    const loadPopulations = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await populationService.getPopulations();
            setPopulations(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    const createPopulation = async (populationData: CreatePopulationData): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            const success = await populationService.createPopulation(populationData);
            if (success) {
                await loadPopulations();
            }
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création');
            return false;
        } finally {
            setSaving(false);
        }
    };

    const updatePopulation = async (id: number, populationData: UpdatePopulationData): Promise<boolean> => {
        console.log(populationData);
        try {
            setSaving(true);
            setError(null);
            await populationService.updatePopulation(id, populationData);
            await loadPopulations();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification');
            return false;
        } finally {
            setSaving(false);
        }
    };

    const deletePopulation = async (id: string): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            await populationService.deletePopulation(id);
            await loadPopulations();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
            return false;
        } finally {
            setSaving(false);
        }
    };

    useEffect(() => {
        loadPopulations();
    }, []);

    return {
        populations,
        loading,
        error,
        saving,
        createPopulation,
        updatePopulation,
        deletePopulation,
        refreshPopulations: loadPopulations
    };
};