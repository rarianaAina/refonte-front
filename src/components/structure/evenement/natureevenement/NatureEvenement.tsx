import { useState } from 'react';
import { DataTable } from '../../../common/DataTable';
import type { Column, Action } from '../../../common/DataTable';
import { useNatureEvenement } from '../../../../hooks/structure/evenement/natureevenement/useNatureEvenement';
import type { NatureCongeConfig } from '../../../../types/natureconge/natureCongeTypes';
import { useTranslation } from '../../../../hooks/useTranslation';
import { CreateNatureCongeModal } from './CreateNatureEvenement';

export const NatureManager = () => {
    const {
        natures,
        loading,
        error,
        deleteNature,
        refreshNatures,
        createNature,
        updateNature
    } = useNatureEvenement();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [creating, setCreating] = useState(false);
    const [editingEvenement, setEditingEvenement] = useState<NatureCongeConfig | null>(null);

    // Colonnes du tableau
    const columns: Column<NatureCongeConfig>[] = [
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
    const actions: Action<NatureCongeConfig>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (nature) => handleEdit(nature)
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (nature) => handleDelete(nature.idNature)
        }
    ];

    const handleDelete = async (idNature: number) => {
        if (window.confirm(t.common.confirmDelete)) {
            await deleteNature(idNature);
        }
    };

    const handleEdit = (natures: NatureCongeConfig) => {
        setEditingEvenement(natures);
        setIsModalOpen(true);
    };

    const handleCreateNew = () => {
        setIsModalOpen(true);
    };


    const handleSubmitCreate = async (formData: any) => {
        setCreating(true);
        try {
            let success: boolean;

            if (editingEvenement) {

                success = await updateNature(editingEvenement.idNature, formData);
            } else {

                success = await createNature(formData);
            }
            if (success) {
                setIsModalOpen(false);
                await refreshNatures();
            }
        } catch (error) {
            console.error('Erreur création groupe:', error);
        } finally {
            setCreating(false);
        }
    };

    return (
        <div className="groupe-manager">
            {/* <div className="content-header">
                <h3>Groupes</h3>
            </div> */}

            <DataTable
                title="Nature d'évènement"
                data={natures}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={false}
                error={error}
                onRefresh={refreshNatures}
                onCreateNew={handleCreateNew}
                createButtonLabel="Nouveau"
                showEntriesSelector={true}
                showPagination={true}
            />

            <CreateNatureCongeModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleSubmitCreate}
                loading={creating}
                nature={editingEvenement}
            />
        </div>
    );
};