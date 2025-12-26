import { useState } from 'react';
import { DataTable } from '../../common/DataTable';
import type { Column, Action } from '../../common/DataTable';
import { useRoles } from '../../../hooks/structure/roles/useRoles';
import type { RoleData } from '../../../types/structure/roles/rolesTypes';
import { useTranslation } from '../../../hooks/useTranslation';
import { CreateRoleModal } from './CreateRoleModal';

export const RolesManager = () => {
    const {
        roles,
        loading,
        error,
        deleteRole,
        updateRole,
        refreshRoles,
        createRole
    } = useRoles();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [creating, setCreating] = useState(false);
    const [editingRole, setEditingRole] = useState<RoleData | null>(null); // Changé: RoleData

    // Colonnes du tableau
    const columns: Column<RoleData>[] = [
        {
            key: 'intitule',
            label: 'Intitulé'
        },

    ];

    // Actions pour chaque ligne
    const actions: Action<RoleData>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (role) => handleEdit(role)
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (role) => handleDelete(role.idRole)
        }
    ];

    const handleDelete = async (id: number) => { // Changé: id: number
        if (window.confirm(t.common.confirmDelete)) {
            await deleteRole(id);
        }
    };

    const handleEdit = (role: RoleData) => { // Changé: typo corrigée
        setEditingRole(role);
        setIsModalOpen(true);
    };

    const handleCreateNew = () => {
        setEditingRole(null); // Réinitialiser l'édition
        setIsModalOpen(true);
    };

    const handleSubmitCreate = async (formData: any) => {
        setCreating(true);
        try {
            let success;
            if (editingRole) {
                // Mode édition
                success = await updateRole(editingRole.idRole, formData);
            } else {
                // Mode création
                success = await createRole(formData);
            }

            if (success) {
                setIsModalOpen(false);
                setEditingRole(null);
                await refreshRoles();
            }
        } catch (error) {
            console.error('Erreur opération role:', error);
        } finally {
            setCreating(false);
        }
    };

    return (
        <div className="role-manager">
            {/* <div className="content-header">
                <h3>Roles</h3>
            </div> */}

            <DataTable
                title="Role d'évènement"
                data={roles}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={false}
                error={error}
                onRefresh={refreshRoles}
                onCreateNew={handleCreateNew}
                createButtonLabel="Nouvelle"
                showEntriesSelector={true}
                showPagination={true}
            />

            <CreateRoleModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingRole(null);
                }}
                onSubmit={handleSubmitCreate}
                loading={creating}
                role={editingRole}
            />
        </div>
    );
};