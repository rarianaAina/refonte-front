import { useState, useEffect } from 'react';
import { exerciceApi } from '../../services/exercice/exerciceApi';
import type { Exercice, ExerciceFormData } from '../../types/exercice/exerciceTypes';

interface UseExerciceReturn {
  exercices: Exercice[];
  loading: boolean;
  saving: boolean;
  error: string | null;
  loadExercices: () => Promise<void>;
  createExercice: (data: ExerciceFormData) => Promise<{ success: boolean; message: string }>;
  updateExercice: (id: number, data: Partial<ExerciceFormData>) => Promise<{ success: boolean; message: string }>;
  ouvrirExercice: (id: number) => Promise<{ success: boolean; message: string }>;
  fermerExercice: (id: number) => Promise<{ success: boolean; message: string }>;
}

export const useExercice = (): UseExerciceReturn => {
  const [exercices, setExercices] = useState<Exercice[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadExercices();
  }, []);

  const loadExercices = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const exercicesData = await exerciceApi.getAllExercices();
      setExercices(exercicesData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors du chargement des exercices';
      setError(errorMessage);
      console.error('Erreur loadExercices:', err);
    } finally {
      setLoading(false);
    }
  };

// Dans useExercice.ts - modifiez createExercice
const createExercice = async (data: ExerciceFormData): Promise<{ success: boolean; message: string }> => {
  try {
    setSaving(true);
    setError(null);
    
    console.log('🎯 Données reçues dans le hook:');
    console.log('  - Année:', data.annee);
    console.log('  - Date début (raw):', data.dateDebut);
    console.log('  - Date fin (raw):', data.dateFin);
    
    // Conversion pour vérification
    const dateDebut = new Date(data.dateDebut);
    const dateFin = new Date(data.dateFin);
    console.log('  - Date début (Date object):', dateDebut);
    console.log('  - Date fin (Date object):', dateFin);
    console.log('  - Date début (ISO):', dateDebut.toISOString());
    console.log('  - Date fin (ISO):', dateFin.toISOString());

    const result = await exerciceApi.createExercice(data);
    console.log('📬 Résultat final:', result);
    
    if (result.success) {
      await loadExercices(); 
    }
    
    return result;
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Erreur lors de la création';
    console.error('💥 Erreur complète:', err);
    setError(errorMessage);
    return { success: false, message: errorMessage };
  } finally {
    setSaving(false);
  }
};
  const updateExercice = async (id: number, data: Partial<ExerciceFormData>): Promise<{ success: boolean; message: string }> => {
    try {
      setSaving(true);
      setError(null);
      const result = await exerciceApi.updateExercice(id, data);
      
      if (result.success) {
        await loadExercices(); // Recharger la liste
      }
      
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de la mise à jour';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setSaving(false);
    }
  };

  const ouvrirExercice = async (id: number): Promise<{ success: boolean; message: string }> => {
    try {
      setSaving(true);
      setError(null);
      const result = await exerciceApi.ouvrirExercice(id);
      
      if (result.success) {
        await loadExercices(); // Recharger la liste
      }
      
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de l\'ouverture';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setSaving(false);
    }
  };

  const fermerExercice = async (id: number): Promise<{ success: boolean; message: string }> => {
    try {
      setSaving(true);
      setError(null);
      const result = await exerciceApi.fermerExercice(id);
      
      if (result.success) {
        await loadExercices(); // Recharger la liste
      }
      
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de la fermeture';
      setError(errorMessage);
      return { success: false, message: errorMessage };
    } finally {
      setSaving(false);
    }
  };

  return {
    exercices,
    loading,
    saving,
    error,
    loadExercices,
    createExercice,
    updateExercice,
    ouvrirExercice,
    fermerExercice
  };
};