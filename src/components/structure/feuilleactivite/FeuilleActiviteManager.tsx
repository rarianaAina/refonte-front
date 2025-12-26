import { useState } from 'react';
import { DataTable } from '../../../components/common/DataTable';
import type { Column, Action } from '../../../components/common/DataTable';
import { useModelActivites } from '../../../hooks/structure/feuilleactivite/useModelActivites';
import type { ModelActivite } from '../../../types/structure/feuilleactivite/feuilleActiviteTypes';
import { useTranslation } from '../../../hooks/useTranslation';
import { CreateModeleActiviteModal } from './CreateFeuilleActiviteModal';

export const FeuilleActiviteManager = () => {
    const {
        modelActivites,
        loading,
        error,
        deleteModelActivite,
        refreshModelActivites,
        createModelActivite,
        updateModelActivite
    } = useModelActivites();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingModele, setEditingModele] = useState<ModelActivite | null>(null);
    const [creating, setCreating] = useState(false);

    // Colonnes du tableau
    const columns: Column<ModelActivite>[] = [
        {
            key: 'code',
            label: 'Code'
        },
        {
            key: 'intitule',
            label: 'Intitulé'
        }
    ];

    // Actions pour chaque ligne
    const actions: Action<ModelActivite>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (modele) => handleEdit(modele)
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (modele) => handleDelete(modele.idModeleActivite)
        },
    ];

    const handleDelete = async (id: number) => {
        if (window.confirm(t.common.confirmDelete)) {
            await deleteModelActivite(id);
        }
    };

    const handleEdit = (modele: ModelActivite) => {
        setEditingModele(modele);
        setIsModalOpen(true);
    };

    const handleCreateNew = () => {
        setEditingModele(null);
        setIsModalOpen(true);
    };

    const handleSubmitCreate = async (formData: any) => {
        setCreating(true);
        try {
            let success: boolean;
            if (editingModele) {
                success = await updateModelActivite(editingModele.idModeleActivite, formData);
            } else {
                success = await createModelActivite(formData);
            }

            if (success) {
                setIsModalOpen(false);
                setEditingModele(null);
                await refreshModelActivites();
            }
        } catch (error) {
            console.error('Erreur opération modèle d\'activité:', error);
        } finally {
            setCreating(false);
        }
    };

    return (
        <div className="modele-activite-manager">
            {/* <div className="content-header">
                <h3>Modèles d'Activité</h3>
            </div> */}

            <DataTable
                title="Modèles feuille d'activité"
                data={modelActivites}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={false}
                error={error}
                onRefresh={refreshModelActivites}
                onCreateNew={handleCreateNew}
                createButtonLabel="Nouveau modèle"
                showEntriesSelector={true}
                showPagination={true}
            />

            <CreateModeleActiviteModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingModele(null);
                }}
                onSubmit={handleSubmitCreate}
                loading={creating}
                modele={editingModele}
            />
        </div>
    );
};