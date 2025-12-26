import { useState, useEffect } from 'react';
import type { Population, ModelActivite, Civilite, Pays } from '../../../types/structure/referentiel/referentielTypes';
import { referentielService } from '../../../services/structure/salarie/referentielService';

export const useReferentiel = () => {
    const [populations, setPopulations] = useState<Population[]>([]);
    const [modelActivites, setModelActivites] = useState<ModelActivite[]>([]);
    const [civilites, setCivilites] = useState<Civilite[]>([]);
    const [pays, setPays] = useState<Pays[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadReferentiels = async () => {
        try {
            setLoading(true);
            setError(null);

            // Charger tous les référentiels en parallèle
            const [populationsData, modelActivitesData, paysData] = await Promise.all([
                referentielService.getPopulations(),
                referentielService.getModelActivites(),
                //referentielService.getCivilites(),
                referentielService.getPays()
            ]);
            console.log('Référentiels chargés:', {
                populationsData,
                modelActivitesData,
                //civilitesData,
                paysData
            });
            setPopulations(populationsData);
            setModelActivites(modelActivitesData);
            //setCivilites(civilitesData);
            setPays(paysData);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue lors du chargement des référentiels');
        } finally {
            setLoading(false);
        }
    };

    // Méthodes individuelles pour recharger chaque référentiel
    const loadPopulations = async () => {
        try {
            const data = await referentielService.getPopulations();
            setPopulations(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors du chargement des populations');
        }
    };


    // const loadCivilites = async () => {
    //     try {
    //         const data = await referentielService.getCivilites();
    //         setCivilites(data);
    //     } catch (err) {
    //         setError(err instanceof Error ? err.message : 'Erreur lors du chargement des civilités');
    //     }
    // };

    const loadModelActivites = async () => {
        try {
            const data = await referentielService.getModelActivites();
            setModelActivites(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors du chargement des modèles d\'activité');
        }
    };

    const loadPays = async () => {
        try {
            const data = await referentielService.getPays();
            setPays(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors du chargement des pays');
        }
    };

    useEffect(() => {
        loadReferentiels();
    }, []);

    return {
        populations,
        modelActivites,
        civilites,
        pays,
        loading,
        error,
        refreshReferentiels: loadReferentiels,
        refreshPopulations: loadPopulations,
        refreshModelActivites: loadModelActivites,
        //refreshCivilites: loadCivilites,
        refreshPays: loadPays
    };
};