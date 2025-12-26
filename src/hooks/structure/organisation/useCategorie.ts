import { useState, useEffect } from 'react';
import type { Categorie, CreateCategorieData, UpdateCategorieData } from '../../../types/structure/organisation/organisationTypes';
import { categorieService } from '../../../services/structure/organisation/categorieService';

export const useCategorie = () => {
    const [categories, setCategories] = useState<Categorie[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [saving, setSaving] = useState<boolean>(false);

    const loadCategories = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await categorieService.getCategories();
            setCategories(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    const createCategorie = async (categorieData: CreateCategorieData): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            const success = await categorieService.createCategorie(categorieData);
            if (success) {
                await loadCategories();
            }
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création');
            return false;
        } finally {
            setSaving(false);
        }
    };

    const updateCategorie = async (id: number, categorieData: UpdateCategorieData): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            await categorieService.updateCategorie(id, categorieData);
            await loadCategories();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification');
            return false;
        } finally {
            setSaving(false);
        }
    };

    const deleteCategorie = async (id: string): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            await categorieService.deleteCategorie(id);
            await loadCategories();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
            return false;
        } finally {
            setSaving(false);
        }
    };

    useEffect(() => {
        loadCategories();
    }, []);

    return {
        categories,
        loading,
        error,
        saving,
        createCategorie,
        updateCategorie,
        deleteCategorie,
        refreshCategories: loadCategories
    };
};