import { API_BASE_URL } from '../../lib/api';

export interface SemaineInfo {
    nbSemaines: number;
    premiereSemaine: number;
    derniereSemaine: number;
    debutMois: number;
    finMois: number;
    dateDebut: string;
    dateFin: string;
}

export const semaineApi = {
    /**
     * Récupère les informations des semaines pour une période donnée
     */
    async getSemaineInfo(debut: string, fin: string): Promise<SemaineInfo> {
        console.log('🔍 Appel API getSemaineInfo avec:', { debut, fin });

        if (!debut || !fin) {
            throw new Error('Les dates de début et fin sont requises');
        }

        const start = new Date(debut);
        const end = new Date(fin);

        if (end <= start) {
            throw new Error('La date de fin doit être après la date de début');
        }

        try {
            // Essayer d'abord avec GET
            console.log('🔄 Tentative avec GET...');
            const getResponse = await fetch(`${API_BASE_URL}/semaine/infosemaine?debut=${debut}&fin=${fin}`);

            console.log('📡 Réponse GET:', getResponse.status, getResponse.statusText);

            if (getResponse.ok) {
                const semaineInfo: SemaineInfo = await getResponse.json();
                console.log('✅ Données reçues de l\'API (GET):', semaineInfo);

                if (semaineInfo.nbSemaines > 0) {
                    return semaineInfo;
                } else {
                    console.warn('⚠️ API retourne 0 semaines avec GET, essai avec POST...');
                    return await this.tryGetRequest(debut, fin);
                }
            } else {
                console.warn('⚠️ GET échoue, essai avec POST...');
                return await this.tryGetRequest(debut, fin);
            }
        } catch (error) {
            console.error('❌ Erreur lors de l\'appel GET:', error);
            // Fallback vers POST en cas d'erreur
            return await this.tryGetRequest(debut, fin);
        }
    },

    /**
     * Tentative avec POST (fallback)
     */
    async tryPostsRequest(debut: string, fin: string): Promise<SemaineInfo> {
        try {
            console.log('🔄 Tentative avec POST...');
            const postResponse = await fetch(`${API_BASE_URL}/semaine/infosemaine/`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ debut, fin })
            });

            console.log('📡 Réponse POST:', postResponse.status, postResponse.statusText);

            if (!postResponse.ok) {
                throw new Error(`Erreur HTTP ${postResponse.status}`);
            }

            const semaineInfo: SemaineInfo = await postResponse.json();
            console.log('✅ Données reçues de l\'API (POST):', semaineInfo);

            if (semaineInfo.nbSemaines <= 0) {
                throw new Error('L\'API retourne 0 semaines pour les dates fournies');
            }

            return semaineInfo;
        } catch (error) {
            console.error('❌ Erreur lors de l\'appel POST:', error);
            throw new Error(`Impossible de récupérer les informations des semaines: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
        }
    },

    async tryGetRequest(debut: string, fin: string): Promise<SemaineInfo> {
        try {
            console.log('🔄 Tentative avec GET...');

            // Alternative avec template string
            const getResponse = await fetch(
                `${API_BASE_URL}/semaine/infosemaine/?debut=${encodeURIComponent(debut)}&fin=${encodeURIComponent(fin)}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            console.log('📡 Réponse GET:', getResponse.status, getResponse.statusText);

            if (!getResponse.ok) {
                throw new Error(`Erreur HTTP ${getResponse.status}`);
            }

            const semaineInfo: SemaineInfo = await getResponse.json();
            console.log('✅ Données reçues de l\'API (GET):', semaineInfo);

            if (semaineInfo.nbSemaines <= 0) {
                throw new Error('L\'API retourne 0 semaines pour les dates fournies');
            }

            return semaineInfo;
        } catch (error) {
            console.error('❌ Erreur lors de l\'appel GET:', error);
            throw new Error(`Impossible de récupérer les informations des semaines: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
        }
    },
    /**
     * Test manuel de l'API avec des dates fixes
     */
    async testApi(): Promise<SemaineInfo> {
        console.log('🧪 Test manuel de l\'API...');
        try {
            const testResponse = await fetch(`${API_BASE_URL}/semaine/infosemaine?debut=2024-01-01&fin=2024-12-31`);

            if (!testResponse.ok) {
                throw new Error(`Erreur HTTP ${testResponse.status}`);
            }

            const testData = await testResponse.json();
            console.log('🧪 Résultat test API:', testData);
            return testData;
        } catch (error) {
            console.error('❌ Test API échoué:', error);
            throw error;
        }
    }
};