import { useState, useEffect } from 'react';
import { campagneService } from '../../services/campagne/campagneService';
import type { PeriodeOuverte } from '../../types/campagne/campagneTypes';

export const usePeriodesOuvertes = () => {
    const [periodesOuvertes, setPeriodesOuvertes] = useState<PeriodeOuverte[]>([]);
    const [periodeCourante, setPeriodeCourante] = useState<PeriodeOuverte | null>(null);
    const [periodeSelectionnee, setPeriodeSelectionnee] = useState<number>(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Charger les périodes ouvertes
    const chargerPeriodesOuvertes = async () => {
        setLoading(true);
        setError(null);
        try {
            const periodes = await campagneService.getPeriodesOuvertes();
            setPeriodesOuvertes(periodes);

            // Trouver la période courante (ptravail = 1)
            const periodeActuelle = periodes.find(p => p.ptravail === 1);

            if (periodeActuelle) {
                setPeriodeCourante(periodeActuelle);
                setPeriodeSelectionnee(periodeActuelle.idPeriode);
                console.log('🟢 Période courante trouvée:', periodeActuelle);
            } else if (periodes.length > 0) {
                // Si aucune période n'a ptravail = 1, prendre la première
                setPeriodeSelectionnee(periodes[0].idPeriode);
                console.log('🟡 Aucune période courante trouvée, utilisation de la première période');
            }

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors du chargement des périodes ouvertes');
            console.error('Erreur usePeriodesOuvertes:', err);
        } finally {
            setLoading(false);
        }
    };

    // Changer la période en cours
    const changerPeriodeEnCours = async (): Promise<boolean> => {
        if (!periodeSelectionnee) {
            setError('Veuillez sélectionner une période');
            return false;
        }

        setLoading(true);
        setError(null);
        try {
            await campagneService.changerPeriodeEnCours(periodeSelectionnee);

            // Mettre à jour la période courante après changement
            const nouvellePeriodeCourante = periodesOuvertes.find(p => p.idPeriode === periodeSelectionnee);
            if (nouvellePeriodeCourante) {
                setPeriodeCourante(nouvellePeriodeCourante);
            }

            return true;
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Erreur lors du changement de période';
            setError(errorMessage);
            console.error('Erreur changement période:', err);
            return false;
        } finally {
            setLoading(false);
        }
    };

    // Recharger les périodes
    const recharger = () => {
        chargerPeriodesOuvertes();
    };

    // Charger au montage
    useEffect(() => {
        chargerPeriodesOuvertes();
    }, []);

    return {
        periodesOuvertes,
        periodeCourante, // Nouveau: période actuellement active
        periodeSelectionnee,
        setPeriodeSelectionnee,
        loading,
        error,
        changerPeriodeEnCours,
        recharger
    };
};