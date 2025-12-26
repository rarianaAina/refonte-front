import { useState, useEffect } from 'react';
import type { FormatConfig } from '../../types/paramgen/parametresTypes';
import { formatsService } from '../../services/paramgen/formatsService';
import type { Organisation } from '../../types/organisation/organisationTypes';

export const useFormats = () => {
  const [data, setData] = useState<FormatConfig[]>([]);
  const [organisations, setOrganisations] = useState<Organisation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState<boolean>(false);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Charger les formats et les organisations en parallèle
      const [formatsResponse, orgsResponse] = await Promise.all([
        formatsService.getFormats(),
        formatsService.getOrganisations()
      ]);

      setData(formatsResponse);
      setOrganisations(orgsResponse);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  const saveData = async (saveData: FormatConfig[]): Promise<boolean> => {
    try {
      setSaving(true);
      setError(null);
      const response = await formatsService.saveFormats(saveData);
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

  return {
    data,
    organisations,
    loading,
    error,
    saving,
    saveData,
    refresh: loadData
  };
};