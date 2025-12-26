import type { Role, CreateRoleData, UpdateRoleData } from '../../../types/structure/roles/rolesTypes';
import { API_BASE_URL } from '../../../lib/api';

export const roleService = {
    async getRoles(): Promise<Role[]> {
        const response = await fetch(`${API_BASE_URL}/role`);
        if (!response.ok) throw new Error('Erreur lors de la récupération des roles');
        return response.json();
    },

    async createRole(roleData: CreateRoleData): Promise<boolean> {
        const response = await fetch(`${API_BASE_URL}/role`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(roleData),
        });

        if (!response.ok) {
            throw new Error('Erreur lors de la création de la role');
        }
        return true;
    },

    async updateRole(id: number, roleData: UpdateRoleData): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/role/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(roleData),
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la mise à jour de la role');
        }
    },

    async deleteRole(id: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/role/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Erreur lors de la suppression de la role');
        }
    }
};