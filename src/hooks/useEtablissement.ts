import { useState, useEffect } from 'react';
import { etablissementApi } from '../services/etablissementApi';
import type { FormData } from '../types/etablissementTypes';

interface UseEtablissementReturn {
  data: FormData | null;
  loading: boolean;
  saving: boolean;
  error: string | null;
  loadEtablissement: () => Promise<void>;
  saveEtablissement: (formData: FormData) => Promise<{ success: boolean; message: string }>;
}

export const useEtablissement = (): UseEtablissementReturn => {
  const [data, setData] = useState<FormData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadEtablissement();
  }, []);

  const loadEtablissement = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const etablissementData = await etablissementApi.getEtablissement();
      setData(etablissementData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors du chargement des données';
      setError(errorMessage);
      console.error('Erreur loadEtablissement:', err);
    } finally {
      setLoading(false);
    }
  };

  const saveEtablissement = async (formData: FormData): Promise<{ success: boolean; message: string }> => {
    try {
      setSaving(true);
      setError(null);
      const result = await etablissementApi.saveEtablissement(formData);

      if (result.success) {
        setData(formData);
      } else {
        setError(result.message || 'Erreur lors de la sauvegarde');
      }

      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur inconnue lors de la sauvegarde';
      setError(errorMessage);
      console.error('Erreur saveEtablissement:', err);
      return { success: false, message: errorMessage };
    } finally {
      setSaving(false);
    }
  };

  return {
    data,
    loading,
    saving,
    error,
    loadEtablissement,
    saveEtablissement
  };
};