import { useState, useEffect } from 'react';
import type { SessionConfig, CreateSessionConfig } from '../../types/paramgen/parametresTypes';
import { sessionService } from '../../services/paramgen/sessionService';

export const useSession = () => {
  const [data, setData] = useState<SessionConfig | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState<boolean>(false);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await sessionService.getSession();
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  const saveData = async (saveData: CreateSessionConfig): Promise<boolean> => {
    try {
      setSaving(true);
      setError(null);
      const response = await sessionService.saveSession(saveData);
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