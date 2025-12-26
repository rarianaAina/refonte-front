import { useState, useEffect } from 'react';
import type { AuthentificationConfig } from '../../types/paramgen/parametresTypes';
import { authentificationService } from '../../services/paramgen/authentificationService';

export const useAuthentification = () => {
  const [data, setData] = useState<AuthentificationConfig | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState<boolean>(false);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await authentificationService.getAuthentification();
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue lors du chargement');
      // Fournir des données par défaut en cas d'erreur
      setData({
        id: 0,
        activeDirectory: {
          active: false,
          domaine: '',
          serveur: '',
          portLdap: 389,
          utilisateurLdap: '',
          motDePasseLdap: ''
        },
        politiqueMotDePasse: {
          validiteMois: 90,
          exigerMinuscule: true,
          exigerMajuscule: true,
          exigerChiffre: true,
          exigerSpecial: false,
          longueurMin: 8,
          longueurMax: 16,
          caractereAutorise: ''

        }
      });
    } finally {
      setLoading(false);
    }
  };

  const saveData = async (saveData: AuthentificationConfig): Promise<boolean> => {
    try {
      setSaving(true);
      setError(null);
      const response = await authentificationService.saveAuthentification(saveData);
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
    loading,
    error,
    saving,
    saveData,
    refresh: loadData
  };
};