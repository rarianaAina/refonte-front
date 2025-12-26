import { useState } from 'react';
import { DataTable } from '../../common/DataTable';
import type { Column, Action } from '../../common/DataTable';
import { useTypesSemaine } from '../../../hooks/structure/typesemaine/useTypeSemaine';
import type { TypeSemaine } from '../../../types/structure/typesemaine/typeSemaineTypes';
import { useTranslation } from '../../../hooks/useTranslation';
import { CreateTypeSemaineModal } from './CreateTypeSemaineModal';

export const TypeSemaineManager = () => {
    const {
        typesSemaine,
        loading,
        error,
        deleteTypeSemaine,
        refreshTypesSemaine,
        createTypeSemaine,
        updateTypeSemaine
    } = useTypesSemaine();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [creating, setCreating] = useState(false);
    const [editingTypeSemaine, setEditingTypeSemaine] = useState<TypeSemaine | null>(null);

    // Colonnes du tableau
    const columns: Column<TypeSemaine>[] = [
        {
            key: 'nom',
            label: 'Nom'
        },
        {
            key: 'jourTravail',
            label: 'Nombre jours de travail',
            render: (value: number) => value.toString()
        },
        {
            key: 'jourRepos',
            label: 'Nombre jours de repos',
            render: (value: number) => value.toString()
        }
    ];

    // Actions pour chaque ligne
    const actions: Action<TypeSemaine>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (typeSemaine) => handleEdit(typeSemaine)
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (typeSemaine) => handleDelete(typeSemaine.idRegle)
        }
    ];

    const handleDelete = async (id: number) => {
        if (window.confirm(t.common.confirmDelete)) {
            await deleteTypeSemaine(id);
        }
    };

    const handleEdit = (typeSemaine: TypeSemaine) => {
        setEditingTypeSemaine(typeSemaine);
        setIsModalOpen(true);
    };

    const handleCreateNew = () => {
        setIsModalOpen(true);
    };

    const handleSubmitCreate = async (formData: any) => {
        setCreating(true);
        try {
            let success: boolean;

            if (editingTypeSemaine) {

                success = await updateTypeSemaine(editingTypeSemaine.idRegle, formData);
            } else {

                success = await createTypeSemaine(formData);
            }
            if (success) {
                setIsModalOpen(false);
                await refreshTypesSemaine();
            }
        } catch (error) {
            console.error('Erreur création:', error);
        } finally {
            setCreating(false);
        }
    };

    return (
        <div className="type-semaine-manager">
            {/* <div className="content-header">
                <h3>Types de semaine</h3>
            </div> */}

            <DataTable
                title="Types de semaine"
                data={typesSemaine}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={false}
                error={error}
                onRefresh={refreshTypesSemaine}
                onCreateNew={handleCreateNew}
                createButtonLabel="Nouveau"
                showEntriesSelector={true}
                showPagination={true}
            />

            <CreateTypeSemaineModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleSubmitCreate}
                loading={creating}
                typeSemaine={editingTypeSemaine}
            />
        </div>
    );
};