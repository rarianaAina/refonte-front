import { useState, useEffect } from 'react';
import { pointeuseService } from '../../services/pointeuse/pointeuseService';
import type { Pointeuse, TypePointeuse, StatutPointeuse } from '../../types/pointeuse/pointeuseTypes';

export const usePointeuse = () => {
    const [pointeuses, setPointeuses] = useState<Pointeuse[]>([]);
    const [typesPointeuse, setTypesPointeuse] = useState<TypePointeuse[]>([]);
    const [statutsPointeuse, setStatutsPointeuse] = useState<StatutPointeuse[]>([]);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadPointeuses = async () => {
        setLoading(true);
        setError(null);
        try {
            const [pointeusesData, typesData, statutsData] = await Promise.all([
                pointeuseService.getPointeuses(),
                pointeuseService.getTypesPointeuse(),
                pointeuseService.getStatutsPointeuse()
            ]);

            setPointeuses(pointeusesData);
            setTypesPointeuse(typesData);
            setStatutsPointeuse(statutsData);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur inconnue');
        } finally {
            setLoading(false);
        }
    };

    const ajouterPointeuse = async (pointeuse: Omit<Pointeuse, 'idPointeuse'>) => {
        setSaving(true);
        setError(null);
        try {
            await pointeuseService.addPointeuse(pointeuse);
            await loadPointeuses();
            return { success: true, message: 'Pointeuse ajoutée avec succès' };
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Erreur inconnue';
            setError(message);
            return { success: false, message };
        } finally {
            setSaving(false);
        }
    };

    const modifierPointeuse = async (id: number, pointeuse: Omit<Pointeuse, 'idPointeuse'>) => {
        setSaving(true);
        setError(null);
        try {
            await pointeuseService.updatePointeuse(id, pointeuse);
            await loadPointeuses();
            return { success: true, message: 'Pointeuse modifiée avec succès' };
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Erreur inconnue';
            setError(message);
            return { success: false, message };
        } finally {
            setSaving(false);
        }
    };

    const supprimerPointeuse = async (id: number) => {
        setSaving(true);
        setError(null);
        try {
            await pointeuseService.deletePointeuse(id);
            await loadPointeuses();
            return { success: true, message: 'Pointeuse supprimée avec succès' };
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Erreur inconnue';
            setError(message);
            return { success: false, message };
        } finally {
            setSaving(false);
        }
    };

    //Connecter la pointeuse
    const connecterPointeuse = async (id: number) => {
        setSaving(true);
        setError(null);
        try {
            await pointeuseService.connecterPointeuse(id);
            await loadPointeuses();
            return { success: true, message: 'Pointeuse connectée avec succès' };
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Erreur inconnue';
            setError(message);
            return { success: false, message };
        } finally {
            setSaving(false);
        }
    };

    useEffect(() => {
        loadPointeuses();
    }, []);

    return {
        pointeuses,
        typesPointeuse,
        statutsPointeuse,
        loading,
        saving,
        error,
        ajouterPointeuse,
        modifierPointeuse,
        connecterPointeuse,
        supprimerPointeuse,
        loadPointeuses,
    };
};