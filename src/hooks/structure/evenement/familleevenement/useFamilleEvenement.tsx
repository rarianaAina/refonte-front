import { useState, useEffect } from 'react';
import type { FamilleData, CreateFamilleData, UpdateFamilleData } from '../../../../types/structure/evenement/familleevenement/familleEvenementTypes';
import { familleNatureCongeService } from '../../../../services/famillenatureconge/familleNatureCongeService';

export const useFamille = () => {
    const [familles, setFamilles] = useState<FamilleData[]>([]); // Changé: setFamilles au lieu de setFamille
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadFamilles = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await familleNatureCongeService.getFamilleNature(); // Changé: ajout des parenthèses ()
            setFamilles(data); // Changé: setFamilles au lieu de setFamille
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue lors du chargement des familles');
        } finally {
            setLoading(false);
        }
    };

    const createFamille = async (familleData: CreateFamilleData): Promise<boolean> => {
        try {
            setError(null);
            const success = await familleNatureCongeService.createFamille(familleData); // Changé: familleNatureCongeService au lieu de familleService
            if (success) {
                await loadFamilles();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création de la famille');
            return false;
        }
    };

    const updateFamille = async (id: number, familleData: UpdateFamilleData): Promise<boolean> => { // Changé: id: number
        try {
            setError(null);
            const success = await familleNatureCongeService.updateFamille(id, familleData); // Changé: id au lieu de code
            if (success) {
                await loadFamilles();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification de la famille');
            return false;
        }
    };

    const deleteFamille = async (id: number): Promise<boolean> => { // Changé: id: number
        try {
            setError(null);
            const success = await familleNatureCongeService.deleteFamille(id); // Changé: id au lieu de code
            if (success) {
                await loadFamilles();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression de la famille');
            return false;
        }
    };

    useEffect(() => {
        loadFamilles();
    }, []);

    return {
        familles,
        loading,
        error,
        createFamille,
        updateFamille,
        deleteFamille,
        refreshFamilles: loadFamilles
    };
};