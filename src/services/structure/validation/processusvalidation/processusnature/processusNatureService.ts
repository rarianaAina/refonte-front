import { API_BASE_URL } from '../../../../../lib/api';

export interface ProcessusNatureData {
    idProcNature: number;
    idNature: number;
    idProcessus: number;


}

export const processusNatureService = {
    // Récupérer les étapes d'un processus
    async getProcessusNatures(idProcessus: number, idNature: number): Promise<ProcessusNatureData[]> {
        try {
            const response = await fetch(`${API_BASE_URL}/processus_nature/proc-nature/nature/${idProcessus}/${idNature}`);

            if (!response.ok) {
                const errorText = await response.text();
                console.error("Erreur API procnature:", errorText);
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
    async saveProcessusNature(natureData: ProcessusNatureData): Promise<boolean> {
        const url = natureData.idProcNature > 0
            ? `${API_BASE_URL}/processus_nature/${natureData.idProcNature}`
            : `${API_BASE_URL}/processus_nature`;

        const method = natureData.idProcNature > 0 ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(natureData),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Erreur sauvegarde procnature:", errorText);
            throw new Error(`Erreur lors de la sauvegarde de l'étape: ${response.status}`);
        }

        return true;
    },

    // Supprimer une étape de processus
    async deleteProcessusNature(idProcNature: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/processus_nature/${idProcNature}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Erreur suppression procnature:", errorText);
            throw new Error(`Erreur lors de la suppression de l'étape: ${response.status}`);
        }
    },

    // Synchroniser toutes les étapes d'un processus
    async syncProcessusNatures(idProcessus: number, idNature: number, natures: ProcessusNatureData[]): Promise<void> {
        console.log('Synchronisation des étapes pour processus:', idProcessus, natures);

        try {
            // 1. Supprimer toutes les étapes existantes pour ce processus
            // (Selon votre API, vous pourriez avoir un endpoint pour supprimer par processus)
            const existingNatures = await this.getProcessusNatures(idProcessus, idNature);

            for (const nature of existingNatures) {
                await this.deleteProcessusNature(nature.idProcNature);
            }

            // 2. Créer les nouvelles étapes
            for (const nature of natures) {
                const natureData = {
                    ...nature,
                    idProcessus: idProcessus
                };
                await this.saveProcessusNature(natureData);
            }

            console.log('Synchronisation terminée avec succès');
        } catch (error) {
            console.error('Erreur lors de la synchronisation des étapes:', error);
            throw error;
        }
    }
};