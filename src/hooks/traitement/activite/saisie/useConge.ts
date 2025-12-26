import { useState, useEffect } from 'react';
import type { Conge, CreateCongeData, UpdateCongeData } from '../../../../types/traitement/activite/saisie/congeTypes';
import { congeService } from '../../../../services/traitement/activite/saisie/congeService';

export const useConges = () => {
    const [conges, setConges] = useState<Conge[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [saving, setSaving] = useState<boolean>(false);

    const loadConges = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await congeService.getConges();
            setConges(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue lors du chargement des congés');
        } finally {
            setLoading(false);
        }
    };

    const createConge = async (congeData: CreateCongeData): Promise<Conge | null> => {
        try {
            setSaving(true);
            setError(null);
            const newConge = await congeService.createConge(congeData);
            await loadConges();
            return newConge;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création du congé');
            return null;
        } finally {
            setSaving(false);
        }
    };

    const updateConge = async (id: number, congeData: UpdateCongeData): Promise<Conge | null> => {
        try {
            setSaving(true);
            setError(null);
            const updatedConge = await congeService.updateConge(id, congeData);
            await loadConges();
            return updatedConge;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification du congé');
            return null;
        } finally {
            setSaving(false);
        }
    };

    const deleteConge = async (id: number): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            await congeService.deleteConge(id);
            await loadConges();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression du congé');
            return false;
        } finally {
            setSaving(false);
        }
    };

    const getSolde = async (matricule: string) => {
        try {
            return await congeService.getSolde(matricule);
        } catch (err) {
            console.error('Erreur récupération solde:', err);
            return null;
        }
    };

    useEffect(() => {
        loadConges();
    }, []);

    return {
        conges,
        loading,
        error,
        saving,
        createConge,
        updateConge,
        deleteConge,
        getSolde,
        refreshConges: loadConges
    };
};