import type { Population } from '../../../types/structure/population/populationTypes';
import type { ModelActivite } from '../../../types/structure/feuilleactivite/feuilleActiviteTypes';
import type { Pays } from '../../../types/structure/referentiel/referentielTypes';
import { API_BASE_URL } from '../../../lib/api';

export const referentielService = {
    // Populations
    async getPopulations(): Promise<Population[]> {
        const response = await fetch(`${API_BASE_URL}/population`);
        if (!response.ok) throw new Error('Erreur lors de la récupération des populations');
        return response.json();
    },

    // Modèles d'activité
    async getModelActivites(): Promise<ModelActivite[]> {
        const response = await fetch(`${API_BASE_URL}/modeleactivite`);
        if (!response.ok) throw new Error('Erreur lors de la récupération des modèles d\'activité');
        return response.json();
    },

    async getPays(): Promise<Pays[]> {
        const response = await fetch(`${API_BASE_URL}/Pays`);
        if (!response.ok) throw new Error('Erreur lors de la récupération des pays');
        const data = await response.json();
        console.log('Données des pays reçues:', data);
        return data;
    }
};