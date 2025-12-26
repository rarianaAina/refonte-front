import { useState, useEffect } from 'react';
import type { EtapeValidation, CreateEtapeValidationData, UpdateEtapeValidationData } from '../../../../types/structure/validation/etapevalidation/etapeValidationTypes';
import { etapeValidationService } from '../../../../services/structure/validation/etapevalidation/etapeValidationService';

export const useEtapesValidation = () => {
    const [etapesValidation, setEtapesValidation] = useState<EtapeValidation[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadEtapesValidation = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await etapeValidationService.getEtapesValidation();
            setEtapesValidation(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue lors du chargement des étapes de validation');
        } finally {
            setLoading(false);
        }
    };

    const createEtapeValidation = async (etapeData: CreateEtapeValidationData): Promise<boolean> => {
        try {
            setError(null);
            const success = await etapeValidationService.createEtapeValidation(etapeData);
            if (success) {
                await loadEtapesValidation();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création de l\'étape de validation');
            return false;
        }
    };

    const updateEtapeValidation = async (id: number, etapeData: UpdateEtapeValidationData): Promise<boolean> => {
        try {
            setError(null);
            await etapeValidationService.updateEtapeValidation(id, etapeData);
            await loadEtapesValidation();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification de l\'étape de validation');
            return false;
        }
    };

    const deleteEtapeValidation = async (id: number): Promise<boolean> => {
        try {
            setError(null);
            await etapeValidationService.deleteEtapeValidation(id);
            await loadEtapesValidation();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression de l\'étape de validation');
            return false;
        }
    };

    useEffect(() => {
        loadEtapesValidation();
    }, []);

    return {
        etapesValidation,
        loading,
        error,
        createEtapeValidation,
        updateEtapeValidation,
        deleteEtapeValidation,
        refreshEtapesValidation: loadEtapesValidation
    };
};