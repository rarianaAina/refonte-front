import { useState, useEffect } from 'react';
import type {
    ContenuMail,
    CreateContenuMailData,
    UpdateContenuMailData
} from '../../../../types/structure/validation/contenumail/contenuMailTypes';
import { contenuMailService } from '../../../../services/structure/validation/contenusmail/contenusMailService';

export const useContenuMail = () => {
    const [contenus, setContenus] = useState<ContenuMail[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [saving, setSaving] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // Charger les contenus mail
    const loadContenus = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await contenuMailService.getContenusMail();
            setContenus(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    // Créer un nouveau contenu mail
    const createContenuMail = async (data: CreateContenuMailData): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            const success = await contenuMailService.createContenuMail(data);
            if (success) {
                await loadContenus();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création');
            return false;
        } finally {
            setSaving(false);
        }
    };

    // Modifier un contenu mail
    const updateContenuMail = async (id: number, data: UpdateContenuMailData): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            const success = await contenuMailService.updateContenuMail(id, data);
            if (success) {
                await loadContenus();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification');
            return false;
        } finally {
            setSaving(false);
        }
    };

    // Supprimer un contenu mail
    const deleteContenuMail = async (id: number): Promise<boolean> => {
        try {
            setError(null);
            const success = await contenuMailService.deleteContenuMail(id);
            if (success) {
                await loadContenus();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
            return false;
        }
    };

    useEffect(() => {
        loadContenus();
    }, []);

    return {
        contenus,
        loading,
        saving,
        error,
        createContenuMail,
        updateContenuMail,
        deleteContenuMail,
        refreshContenus: loadContenus
    };
};