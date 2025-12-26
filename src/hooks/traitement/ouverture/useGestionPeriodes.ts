import { useState, useEffect } from 'react';
import { campagneService } from '../../../services/campagne/campagneService';
import type { CampaignMonth, PeriodeOuverte } from '../../../types/campagne/campagneTypes';

interface GestionPeriodeData {
  periodesOuvertes: PeriodeOuverte[];
  periodesFermees: CampaignMonth[];
  loadingOuvertes: boolean;
  loadingFermees: boolean;
  error: string | null;
  ouvrirPeriode: (idPeriode: number) => Promise<boolean>;
  cloturerPeriode: (idPeriode: number) => Promise<boolean>;
  refreshPeriodes: () => Promise<void>;
}

export const useGestionPeriodes = (): GestionPeriodeData => {
  const [periodesOuvertes, setPeriodesOuvertes] = useState<PeriodeOuverte[]>([]);
  const [periodesFermees, setPeriodesFermees] = useState<CampaignMonth[]>([]);
  const [loadingOuvertes, setLoadingOuvertes] = useState<boolean>(true);
  const [loadingFermees, setLoadingFermees] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Charger les périodes ouvertes
  const chargerPeriodesOuvertes = async () => {
    setLoadingOuvertes(true);
    setError(null);
    try {
      const periodes = await campagneService.getPeriodesOuvertes();
      setPeriodesOuvertes(periodes);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors du chargement des périodes ouvertes';
      setError(errorMessage);
      console.error('Erreur chargement périodes ouvertes:', err);
    } finally {
      setLoadingOuvertes(false);
    }
  };

  // Charger les périodes fermées basées sur la colonne ptravail
  const chargerPeriodesFermees = async () => {
    setLoadingFermees(true);
    try {
      const toutesPeriodes = await campagneService.getCampagnes();

      // Filtrer pour obtenir seulement les périodes où ptravail n'est pas égal à 1
      // (ptravail peut être 0, null, ou toute autre valeur)
      const fermees = toutesPeriodes.filter(p => p.ptravail !== 1);
      setPeriodesFermees(fermees);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors du chargement des périodes fermées';
      setError(errorMessage);
      console.error('Erreur chargement périodes fermées:', err);
    } finally {
      setLoadingFermees(false);
    }
  };

  // Ouvrir une période
  const ouvrirPeriode = async (idPeriode: number): Promise<boolean> => {
    setError(null);
    try {
      const success = await campagneService.ouvrirPeriode(idPeriode);
      if (success) {
        // Recharger les données
        await refreshPeriodes();
      }
      return success;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de l\'ouverture de la période';
      setError(errorMessage);
      console.error('Erreur ouverture période:', err);
      return false;
    }
  };

  // Clôturer une période
  const cloturerPeriode = async (idPeriode: number): Promise<boolean> => {
    setError(null);
    try {
      const success = await campagneService.cloturerPeriode(idPeriode);
      if (success) {
        // Recharger les données
        await refreshPeriodes();
      }
      return success;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de la clôture de la période';
      setError(errorMessage);
      console.error('Erreur clôture période:', err);
      return false;
    }
  };

  // Rafraîchir toutes les données
  const refreshPeriodes = async () => {
    await Promise.all([
      chargerPeriodesOuvertes(),
      chargerPeriodesFermees()
    ]);
  };

  // Chargement initial
  useEffect(() => {
    const initialLoad = async () => {
      await Promise.all([
        chargerPeriodesOuvertes(),
        chargerPeriodesFermees()
      ]);
    };
    initialLoad();
  }, []);

  return {
    periodesOuvertes,
    periodesFermees,
    loadingOuvertes,
    loadingFermees,
    error,
    ouvrirPeriode,
    cloturerPeriode,
    refreshPeriodes
  };
};