export const API_BASE_URL = 'http://172.16.1.27:5133/radius';

// Fonction utilitaire pour parser les réponses de l'API
// export const parseResponse = async (response: Response): Promise<any> => {
//     const text = await response.text();

//     if (!text) {
//         return { success: true, message: 'Opération réussie' };
//     }

//     try {
//         return JSON.parse(text);
//     } catch (error) {
//         return {
//             success: response.ok,
//             message: text || 'Opération réussie'
//         };
//     }
// };

export const parseResponse = async (response: Response): Promise<{ success: boolean; message: string }> => {
    const text = await response.text();

    console.log('Réponse brute:', text);
    console.log('Status:', response.status, 'OK:', response.ok);

    // Si le status n'est pas 2xx, c'est une erreur
    if (!response.ok) {
        try {
            const errorData = text ? JSON.parse(text) : { message: 'Erreur inconnue' };
            return {
                success: false,
                message: errorData.message || errorData.title || `Erreur ${response.status}: ${response.statusText}`
            };
        } catch {
            return {
                success: false,
                message: `Erreur ${response.status}: ${text || response.statusText}`
            };
        }
    }

    // Si le status est 2xx et que la réponse est vide
    if (!text || text.trim() === '') {
        return {
            success: true,
            message: 'Données sauvegardées avec succès'
        };
    }

    // Si le status est 2xx et qu'il y a du contenu
    try {
        const data = JSON.parse(text);
        return {
            success: true,
            message: data.message || 'Données sauvegardées avec succès'
        };
    } catch (error) {
        // Si ce n'est pas du JSON mais le status est OK
        return {
            success: true,
            message: text || 'Données sauvegardées avec succès'
        };
    }
};
// Fonctions utilitaires pour les appels API
// export const apiUtils = {
//     async get<T>(url: string): Promise<T> {
//         const response = await fetch(url);

//         if (!response.ok) {
//             throw new Error(`Erreur lors de la récupération des données`);
//         }

//         return await response.json();
//     },

//     async post<T>(url: string, data: any): Promise<T> {
//         const response = await fetch(url, {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//             body: JSON.stringify(data),
//         });

//         return parseResponse(response);
//     },

//     async put<T>(url: string, data: any): Promise<T> {
//         const response = await fetch(url, {
//             method: 'PUT',
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//             body: JSON.stringify(data),
//         });

//         return parseResponse(response);
//     },

//     async delete<T>(url: string): Promise<T> {
//         const response = await fetch(url, {
//             method: 'DELETE',
//         });

//         return parseResponse(response);
//     }
// };