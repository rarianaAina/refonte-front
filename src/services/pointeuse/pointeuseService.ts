import type { Pointeuse, TypePointeuse, StatutPointeuse } from '../../types/pointeuse/pointeuseTypes';
import { API_BASE_URL } from '../../lib/api';


export const pointeuseService = {
    // Récupérer toutes les pointeuses
    async getPointeuses(): Promise<Pointeuse[]> {
        const response = await fetch(`${API_BASE_URL}/pointeuse`);
        if (!response.ok) throw new Error('Erreur lors du chargement des pointeuses');
        return response.json();
    },

    // Ajouter une pointeuse
    async addPointeuse(pointeuse: Omit<Pointeuse, 'idPointeuse'>): Promise<Pointeuse> {
        console.log('📤 Données envoyées à l\'API:', JSON.stringify(pointeuse, null, 2));

        const response = await fetch(`${API_BASE_URL}/pointeuse`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pointeuse),
        });

        console.log('📥 Réponse du serveur:', response.status, response.statusText);

        if (!response.ok) {
            const errorText = await response.text();
            console.error('❌ Erreur détaillée:', errorText);
            throw new Error(`Erreur ${response.status}: ${response.statusText} - ${errorText}`);
        }

        const result = await response.json();
        console.log('✅ Réponse réussie:', result);
        return result;
    },

    // Modifier une pointeuse
    async updatePointeuse(id: number, pointeuse: Omit<Pointeuse, 'idPointeuse'>): Promise<Pointeuse> {
        const response = await fetch(`${API_BASE_URL}/pointeuse/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pointeuse),
        });
        if (!response.ok) throw new Error('Erreur lors de la modification de la pointeuse');
        return response.json();
    },

    // Supprimer une pointeuse
    async deletePointeuse(id: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/pointeuse/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) throw new Error('Erreur lors de la suppression de la pointeuse');
    },

    // Récupérer les types de pointeuse
    async getTypesPointeuse(): Promise<TypePointeuse[]> {
        const response = await fetch(`${API_BASE_URL}/typepointeuse`);
        if (!response.ok) throw new Error('Erreur lors du chargement des types');
        return response.json();
    },

    // Récupérer les statuts
    async getStatutsPointeuse(): Promise<StatutPointeuse[]> {
        const response = await fetch(`${API_BASE_URL}/statuspointeuse`);
        if (!response.ok) throw new Error('Erreur lors du chargement des statuts');
        return response.json();
    },

    //connecter pointeuse
    async connecterPointeuse(id: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/pointeuse/connexion/${id}`, {
            method: 'GET',
        });
        if (!response.ok) throw new Error('Erreur lors de la connexion à la pointeuse');
    },
};