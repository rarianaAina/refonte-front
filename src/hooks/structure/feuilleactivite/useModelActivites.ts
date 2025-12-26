import { useState, useEffect } from 'react';
import type { ModelActivite, CreateModelActiviteData, UpdateModelActiviteData } from '../../../types/structure/feuilleactivite/feuilleActiviteTypes';
import { feuilleActiviteService } from '../../../services/structure/feuilleactivite/feuilleActiviteService';

export const useModelActivites = () => {
    const [modelActivites, setModelActivites] = useState<ModelActivite[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadModelActivites = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await feuilleActiviteService.getModelActivites();
            setModelActivites(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue lors du chargement des modèles d\'activité');
        } finally {
            setLoading(false);
        }
    };

    const createModelActivite = async (modeleData: CreateModelActiviteData): Promise<boolean> => {
        try {
            setError(null);
            const success = await feuilleActiviteService.createModelActivite(modeleData);
            if (success) {
                await loadModelActivites(); // Recharger la liste après création
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création du modèle d\'activité');
            return false;
        }
    };

    const updateModelActivite = async (id: number, modeleData: UpdateModelActiviteData): Promise<boolean> => {
        try {
            setError(null);
            await feuilleActiviteService.updateModelActivite(id, modeleData);
            await loadModelActivites(); // Recharger la liste après modification
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification du modèle d\'activité');
            return false;
        }
    };

    const deleteModelActivite = async (id: number): Promise<boolean> => {
        try {
            setError(null);
            await feuilleActiviteService.deleteModelActivite(id);
            await loadModelActivites(); // Recharger la liste après suppression
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression du modèle d\'activité');
            return false;
        }
    };

    useEffect(() => {
        loadModelActivites();
    }, []);

    return {
        modelActivites,
        loading,
        error,
        createModelActivite,
        updateModelActivite,
        deleteModelActivite,
        refreshModelActivites: loadModelActivites
    };
};