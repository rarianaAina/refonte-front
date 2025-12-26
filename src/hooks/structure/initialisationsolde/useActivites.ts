import { useState, useEffect } from 'react';
import type { Activite, UpdateActiviteData, ActiviteFilters, ActiviteStats } from '../../../types/structure/initialisationsolde/activiteTypes';
import { activiteService } from '../../../services/structure/initialisationsolde/activiteService';

export const useActivites = () => {
    const [activites, setActivites] = useState<Activite[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [saving, setSaving] = useState<boolean>(false);
    const [stats, setStats] = useState<ActiviteStats | null>(null);
    const [filters, setFilters] = useState<ActiviteFilters>({});

    const loadActivites = async (filters?: ActiviteFilters) => {
        try {
            setLoading(true);
            setError(null);
            const data = await activiteService.getActivites(filters);
            setActivites(data);

            // Charger les statistiques
            const statsData = await activiteService.getActiviteStats(filters);
            setStats(statsData);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue lors du chargement des activités');
        } finally {
            setLoading(false);
        }
    };

    const updateActivite = async (id: number, activiteData: UpdateActiviteData): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            await activiteService.updateActivite(id, activiteData);
            await loadActivites(filters); // Recharger avec les filtres actuels
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification de l\'activité');
            return false;
        } finally {
            setSaving(false);
        }
    };

    const applyFilters = (newFilters: ActiviteFilters) => {
        setFilters(newFilters);
        loadActivites(newFilters);
    };

    const resetFilters = () => {
        const clearedFilters = {};
        setFilters(clearedFilters);
        loadActivites(clearedFilters);
    };

    useEffect(() => {
        loadActivites();
    }, []);

    return {
        activites,
        loading,
        error,
        saving,
        stats,
        filters,
        updateActivite,
        applyFilters,
        resetFilters,
        refreshActivites: () => loadActivites(filters)
    };
};