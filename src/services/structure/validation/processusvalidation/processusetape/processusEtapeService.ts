import { API_BASE_URL } from '../../../../../lib/api';

export interface ProcessusEtapeData {
    idProcEtape: number;
    idProcessus: number;
    idEtape: number;
    initFinal: number;
    ordre: number;
}

export const processusEtapeService = {
    // Récupérer les étapes d'un processus
    async getProcessusEtapes(idProcessus: number): Promise<ProcessusEtapeData[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/procetape/proc-etape/procesuss/${idProcessus}`);

            if (!response.ok) {
                const errorText = await response.text();
                console.error("Erreur API procetape:", errorText);
                // Si le endpoint n'existe pas, retourner un tableau vide
                if (response.status === 404) {
                    return [];
                }
                throw new Error(`Erreur lors de la récupération des étapes: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Erreur lors de la récupération des étapes:', error);
            return [];
        }
    },

    // Créer ou mettre à jour une étape de processus
    async saveProcessusEtape(etapeData: ProcessusEtapeData): Promise<boolean> {
        const url = etapeData.idProcEtape > 0
            ? `${API_BASE_URL}/procetape/${etapeData.idProcEtape}`
            : `${API_BASE_URL}/procetape`;

        const method = etapeData.idProcEtape > 0 ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(etapeData),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Erreur sauvegarde procetape:", errorText);
            throw new Error(`Erreur lors de la sauvegarde de l'étape: ${response.status}`);
        }

        return true;
    },

    // Supprimer une étape de processus
    async deleteProcessusEtape(idProcEtape: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/procetape/${idProcEtape}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Erreur suppression procetape:", errorText);
            throw new Error(`Erreur lors de la suppression de l'étape: ${response.status}`);
        }
    },

    // Synchroniser toutes les étapes d'un processus
    async syncProcessusEtapes(idProcessus: number, etapes: ProcessusEtapeData[]): Promise<void> {
        console.log('Synchronisation des étapes pour processus:', idProcessus, etapes);

        try {
            // 1. Supprimer toutes les étapes existantes pour ce processus
            // (Selon votre API, vous pourriez avoir un endpoint pour supprimer par processus)
            const existingEtapes = await this.getProcessusEtapes(idProcessus);

            for (const etape of existingEtapes) {
                await this.deleteProcessusEtape(etape.idProcEtape);
            }

            // 2. Créer les nouvelles étapes
            for (const etape of etapes) {
                const etapeData = {
                    ...etape,
                    idProcessus: idProcessus
                };
                await this.saveProcessusEtape(etapeData);
            }

            console.log('Synchronisation terminée avec succès');
        } catch (error) {
            console.error('Erreur lors de la synchronisation des étapes:', error);
            throw error;
        }
    }
};