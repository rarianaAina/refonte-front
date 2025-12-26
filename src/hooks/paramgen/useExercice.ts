import { useState, useEffect } from 'react';
import type { ExerciceData } from '../../types/paramgen/parametresTypes';
import { exerciceService } from '../../services/paramgen/exerciceService';

export const useExercice = () => {
  const [data, setData] = useState<ExerciceData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState<boolean>(false);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await exerciceService.getExercice();
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  const saveData = async (saveData: ExerciceData): Promise<boolean> => {
    try {
      setSaving(true);
      setError(null);
      const response = await exerciceService.saveExercice(saveData);
      setData(response);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la sauvegarde');
      return false;
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return { data, loading, error, saving, saveData, refresh: loadData };
};