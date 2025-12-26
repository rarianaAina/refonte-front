// hooks/usePays.ts
import { useState, useEffect } from 'react';
import { paysApi } from '../../services/paysApi';
import type { Pays } from '../../types/pays/paysTypes';

interface UsePaysReturn {
  paysList: Pays[];
  loading: boolean;
  error: string | null;
  loadPays: () => Promise<void>;
}

export const usePays = (): UsePaysReturn => {
  const [paysList, setPaysList] = useState<Pays[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPays();
  }, []);

  const loadPays = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const paysData = await paysApi.getAllPays();
      setPaysList(paysData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors du chargement des pays';
      setError(errorMessage);
      console.error('Erreur loadPays:', err);
    } finally {
      setLoading(false);
    }
  };

  return {
    paysList,
    loading,
    error,
    loadPays
  };
};