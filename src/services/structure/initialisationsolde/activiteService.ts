import type { Activite, UpdateActiviteData, ActiviteFilters, ActiviteStats } from '../../../types/structure/initialisationsolde/activiteTypes';
import { API_BASE_URL } from '../../../lib/api';

export const activiteService = {
    async getActivites(filters?: ActiviteFilters): Promise<Activite[]> {
        let url = `${API_BASE_URL}/activite`;

        if (filters) {
            const params = new URLSearchParams();
            if (filters.population) params.append('population', filters.population.toString());
            if (filters.unite) params.append('unite', filters.unite.toString());
            if (filters.service) params.append('service', filters.service.toString());
            if (filters.categorie) params.append('categorie', filters.categorie.toString());
            if (filters.matricule) params.append('matricule', filters.matricule);
            if (filters.nomPrenoms) params.append('nomPrenoms', filters.nomPrenoms);
            if (filters.exercice) params.append('exercice', filters.exercice.toString());

            if (params.toString()) {
                url += `?${params.toString()}`;
            }
        }

        const response = await fetch(url);
        if (!response.ok) throw new Error('Erreur lors de la récupération des activités');
        return response.json();
    },

    async updateActivite(id: number, activiteData: UpdateActiviteData): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/activite/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(activiteData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la mise à jour de l\'activité');
        }
    },

    async getActiviteStats(filters?: ActiviteFilters): Promise<ActiviteStats> {
        let url = `${API_BASE_URL}/activite/stats`;

        if (filters) {
            const params = new URLSearchParams();
            if (filters.population) params.append('population', filters.population.toString());
            if (filters.unite) params.append('unite', filters.unite.toString());
            if (filters.service) params.append('service', filters.service.toString());
            if (filters.categorie) params.append('categorie', filters.categorie.toString());
            if (filters.exercice) params.append('exercice', filters.exercice.toString());

            if (params.toString()) {
                url += `?${params.toString()}`;
            }
        }

        const response = await fetch(url);
        if (!response.ok) throw new Error('Erreur lors de la récupération des statistiques');
        return response.json();
    }
};