import { useState, useEffect } from 'react';
import type { Role, CreateRoleData, UpdateRoleData } from '../../../types/structure/roles/rolesTypes';
import { roleService } from '../../../services/structure/roles/roleService';

export const useRoles = () => {
    const [roles, setRoles] = useState<Role[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadRoles = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await roleService.getRoles();
            setRoles(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue lors du chargement des roles');
        } finally {
            setLoading(false);
        }
    };

    const createRole = async (roleData: CreateRoleData): Promise<boolean> => {
        try {
            setError(null);
            const success = await roleService.createRole(roleData);
            if (success) {
                await loadRoles();
            }
            return success;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création de la role');
            return false;
        }
    };

    const updateRole = async (id: number, roleData: UpdateRoleData): Promise<boolean> => {
        try {
            setError(null);
            await roleService.updateRole(id, roleData);
            await loadRoles();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification de la role');
            return false;
        }
    };

    const deleteRole = async (id: number): Promise<boolean> => {
        try {
            setError(null);
            await roleService.deleteRole(id);
            await loadRoles();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression de la role');
            return false;
        }
    };

    useEffect(() => {
        loadRoles();
    }, []);

    return {
        roles,
        loading,
        error,
        createRole,
        updateRole,
        deleteRole,
        refreshRoles: loadRoles
    };
};