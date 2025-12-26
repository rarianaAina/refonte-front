import { useState, useEffect } from 'react';
import type { CampaignMonth, CreateCampagneData } from '../../types/campagne/campagneTypes';
import { campagneService } from '../../services/campagne/campagneService';
import type { Exercice } from '../../types/exercice/exerciceTypes';
// Dans useCampagnes.ts

export const useCampagnes = () => {
  const [campagnes, setCampagnes] = useState<CampaignMonth[]>([]);
  const [exercices, setExercices] = useState<Exercice[]>([]);
  const [selectedExercice, setSelectedExercice] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [exercicesLoading, setExercicesLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Charger les exercices
  const loadExercices = async () => {
    try {
      setExercicesLoading(true);
      setError(null);
      const exercicesData = await campagneService.getExercices();
      setExercices(exercicesData);

      // Sélectionner le premier exercice par défaut
      if (exercicesData.length > 0 && !selectedExercice) {
        setSelectedExercice(exercicesData[0].idExercice);
      }

      return exercicesData;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du chargement des exercices');
      return [];
    } finally {
      setExercicesLoading(false);
    }
  };

  // Charger les campagnes pour un exercice spécifique
  const loadCampagnes = async (idExercice: number) => {
    try {
      setLoading(true);
      setError(null);
      const data = await campagneService.getCampagnesByExercice(idExercice);
      setCampagnes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du chargement des campagnes');
    } finally {
      setLoading(false);
    }
  };

  // Créer une nouvelle campagne
  const createCampagne = async (campagneData: CreateCampagneData): Promise<boolean> => {
    try {
      setError(null);
      const success = await campagneService.createCampagne(campagneData);
      if (success && selectedExercice) {
        // Recharger les campagnes après création
        await loadCampagnes(selectedExercice);
      }
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la création');
      return false;
    }
  };

  // Charger les données initiales
  useEffect(() => {
    const initializeData = async () => {
      const exercicesData = await loadExercices();
      if (exercicesData.length > 0 && !selectedExercice) {
        const firstExerciceId = exercicesData[0].idExercice;
        setSelectedExercice(firstExerciceId);
        await loadCampagnes(firstExerciceId);
      }
    };

    initializeData();
  }, []);

  // Recharger les campagnes quand l'exercice sélectionné change
  useEffect(() => {
    if (selectedExercice) {
      loadCampagnes(selectedExercice);
    }
  }, [selectedExercice]);

  return {
    campagnes,
    exercices,
    selectedExercice,
    setSelectedExercice,
    loading,
    exercicesLoading,
    error,
    createCampagne,
    refreshCampagnes: () => selectedExercice ? loadCampagnes(selectedExercice) : Promise.resolve(),
    refreshExercices: loadExercices
  };
};