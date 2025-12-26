import { useState } from 'react';
import { DataTable } from '../../../common/DataTable';
import type { Column, Action } from '../../../common/DataTable';
import { useGroupes } from '../../../../hooks/structure/evenement/groupeevenement/useGroupeEvenement';
import type { Groupe } from '../../../../types/structure/groupeevenement/groupeEvenementTypes';
import { useTranslation } from '../../../../hooks/useTranslation';
import { CreateGroupeModal } from './CreateGroupeEvenementModal';

export const GroupeManager = () => {
    const {
        groupes,
        loading,
        error,
        deleteGroupe,
        updateGroupe,
        refreshGroupes,
        createGroupe
    } = useGroupes();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [creating, setCreating] = useState(false);
    const [editingGroupe, setEditingGroupe] = useState<Groupe | null>(null); // Corrigé: editingGroupe au lieu de editinGroupe

    // Colonnes du tableau
    const columns: Column<Groupe>[] = [
        {
            key: 'code',
            label: 'Code'
        },
        {
            key: 'nom',
            label: 'Intitulé'
        }
    ];

    // Actions pour chaque ligne
    const actions: Action<Groupe>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (groupe) => handleEdit(groupe)
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (groupe) => handleDelete(groupe.idGroupAbs)
        }
    ];

    const handleDelete = async (idGroupAbs: number) => {
        if (window.confirm(t.common.confirmDelete)) {
            await deleteGroupe(idGroupAbs);
        }
    };

    const handleEdit = (groupe: Groupe) => {
        setEditingGroupe(groupe);
        setIsModalOpen(true);
    };

    const handleCreateNew = () => {
        setEditingGroupe(null); // Réinitialiser avant création
        setIsModalOpen(true);
    };

    const handleSubmitCreate = async (formData: any) => {
        setCreating(true);
        try {
            let success: boolean;

            if (editingGroupe) {
                // Mode ÉDITION: utiliser updateGroupe
                success = await updateGroupe(editingGroupe.idGroupAbs, formData);
            } else {
                // Mode CRÉATION: utiliser createGroupe
                success = await createGroupe(formData);
            }

            if (success) {
                setIsModalOpen(false);
                setEditingGroupe(null); // Réinitialiser après succès
                await refreshGroupes();
            }
        } catch (error) {
            console.error('Erreur opération groupe:', error);
        } finally {
            setCreating(false);
        }
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
        setEditingGroupe(null); // Réinitialiser à la fermeture
    };

    return (
        <div className="groupe-manager">
            {/* <div className="content-header">
                <h3>Groupes</h3>
            </div> */}

            <DataTable
                title="Groupe d'évènement"
                data={groupes}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={false}
                error={error}
                onRefresh={refreshGroupes}
                onCreateNew={handleCreateNew}
                createButtonLabel="Nouveau"
                showEntriesSelector={true}
                showPagination={true}
            />

            <CreateGroupeModal
                isOpen={isModalOpen}
                onClose={handleModalClose} // Utiliser la fonction de fermeture corrigée
                onSubmit={handleSubmitCreate}
                loading={creating}
                groupe={editingGroupe}
            />
        </div>
    );
};