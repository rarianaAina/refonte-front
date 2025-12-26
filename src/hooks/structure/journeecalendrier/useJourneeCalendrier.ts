import { useState, useEffect } from 'react';
import type { JourneeCalendrier, CreateJourneeCalendrierData, UpdateJourneeCalendrierData } from '../../../types/structure/journeecalendrier/journeeCalendrierTypes';
import { journeeCalendrierService } from '../../../services/structure/journeecalendrier/journeeCalendrierService';

export const useJourneesCalendrier = () => {
    const [journees, setJournees] = useState<JourneeCalendrier[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Charger les journées calendrier
    const loadJournees = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await journeeCalendrierService.getJourneesCalendrier();
            setJournees(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    // Créer une nouvelle journée calendrier
    const createJournee = async (journeeData: CreateJourneeCalendrierData): Promise<boolean> => {
        try {
            setError(null);
            const success = await journeeCalendrierService.createJourneeCalendrier(journeeData);
            if (success) {
                await loadJournees();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création');
            return false;
        }
    };

    // Modifier une journée calendrier
    const updateJournee = async (id: number, journeeData: UpdateJourneeCalendrierData): Promise<boolean> => {
        try {
            setError(null);
            const success = await journeeCalendrierService.updateJourneeCalendrier(id, journeeData);
            if (success) {
                await loadJournees();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification');
            return false;
        }
    };

    // Supprimer une journée calendrier
    const deleteJournee = async (id: number): Promise<boolean> => {
        try {
            setError(null);
            const success = await journeeCalendrierService.deleteJourneeCalendrier(id);
            if (success) {
                await loadJournees();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
            return false;
        }
    };

    useEffect(() => {
        loadJournees();
    }, []);

    return {
        journees,
        loading,
        error,
        createJournee,
        updateJournee,
        deleteJournee,
        refreshJournees: loadJournees
    };
};