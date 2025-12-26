import { useState, useEffect } from 'react';
import type { Groupe, CreateGroupeData, UpdateGroupeData } from '../../../../types/structure/groupeevenement/groupeEvenementTypes';
import { groupeService } from '../../../../services/structure/groupeevenement/groupeEvenementService';

export const useGroupes = () => {
    const [groupes, setGroupes] = useState<Groupe[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadGroupes = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await groupeService.getGroupes();
            setGroupes(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue lors du chargement des groupes');
        } finally {
            setLoading(false);
        }
    };

    const createGroupe = async (groupeData: CreateGroupeData): Promise<boolean> => {
        try {
            setError(null);
            const success = await groupeService.createGroupe(groupeData);
            if (success) {
                await loadGroupes();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création du groupe');
            return false;
        }
    };

    const updateGroupe = async (idGroupAbs: number, groupeData: UpdateGroupeData): Promise<boolean> => {
        try {
            setError(null);
            const success = await groupeService.updateGroupe(idGroupAbs, groupeData);
            if (success) {
                await loadGroupes();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification du groupe');
            return false;
        }
    };

    const deleteGroupe = async (idGroupAbs: number): Promise<boolean> => {
        try {
            setError(null);
            const success = await groupeService.deleteGroupe(idGroupAbs);
            if (success) {
                await loadGroupes();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression du groupe');
            return false;
        }
    };

    useEffect(() => {
        loadGroupes();
    }, []);

    return {
        groupes,
        loading,
        error,
        createGroupe,
        updateGroupe,
        deleteGroupe,
        refreshGroupes: loadGroupes
    };
};