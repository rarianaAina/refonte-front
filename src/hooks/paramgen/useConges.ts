import { useState, useEffect } from 'react';
import { congesService } from '../../services/paramgen/congesService';
import type { CongesConfig, CreateCongesConfig } from '../../types/paramgen/parametresTypes';

export const useConges = () => {
  const [data, setData] = useState<CongesConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const result = await congesService.getConges();
        setData(Array.isArray(result) ? result : [result]);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erreur lors du chargement');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const saveData = async (config: CongesConfig): Promise<boolean> => {
    try {
      setSaving(true);

      // Si idParamDroit existe, c'est une mise à jour (PUT)
      if (config.idParamDroit && config.idParamDroit > 0) {
        await congesService.updateConges(config);
      } else {
        // Sinon c'est une création (POST)
        const createData: CreateCongesConfig = {
          droit: config.droit,
          idNature: config.idNature,
          anterieur: config.anterieur
        };
        await congesService.createConges(createData);
      }

      // Recharger les données après sauvegarde
      const updatedData = await congesService.getConges();
      setData(Array.isArray(updatedData) ? updatedData : [updatedData]);

      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la sauvegarde');
      return false;
    } finally {
      setSaving(false);
    }
  };

  return { data, loading, error, saving, saveData };
};