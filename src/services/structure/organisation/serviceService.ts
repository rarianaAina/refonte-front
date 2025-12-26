import type { Service, CreateServiceData } from '../../../types/structure/organisation/organisationTypes';
import { API_BASE_URL } from '../../../lib/api';

export const serviceService = {
    async getServices(): Promise<Service[]> {
        const response = await fetch(`${API_BASE_URL}/service`);
        if (!response.ok) {
            throw new Error('Erreur lors de la récupération des services');
        }
        return response.json();
    },

    async createService(serviceData: CreateServiceData): Promise<boolean> {
        const response = await fetch(`${API_BASE_URL}/service`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(serviceData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la création du service');
        }
        return true;
    },

    async updateService(id: number, serviceData: CreateServiceData): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/service/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(serviceData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la mise à jour du service');
        }
    },

    async deleteService(id: string): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/service/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la suppression du service');
        }
    }
};