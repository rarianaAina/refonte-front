import { useState } from 'react';
import { DataTable } from '../../../components/common/DataTable';
import type { Column, Action } from '../../../components/common/DataTable';
import { useEvenements } from '../../../hooks/structure/reglecalcul/useEvenements';
import type { Evenement } from '../../../types/structure/reglecalcul/evenementTypes';
import { useTranslation } from '../../../hooks/useTranslation';
import { CreateEvenementModal } from './CreateEvenementModal';

export const EvenementManager = () => {
    const {
        evenements,
        loading,
        error,
        deleteEvenement,
        refreshEvenements,
        createEvenement,
        updateEvenement
    } = useEvenements();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEvenement, setEditingEvenement] = useState<Evenement | null>(null);
    const [creating, setCreating] = useState(false);

    // Colonnes du tableau
    const columns: Column<Evenement>[] = [
        {
            key: 'code',
            label: 'Code'
        },
        {
            key: 'intitule',
            label: 'Nature'
        },
        {
            key: 'milieuFin',
            label: 'Milieu/Fin',
            render: (evenement) => {
                switch (evenement.milieuFin) {
                    case 'M': return 'Milieu';
                    case 'F': return 'Fin';
                    case 'MF': return 'Milieu-Fin';
                    default: return evenement.milieuFin;
                }
            }
        }
    ];

    // Actions pour chaque ligne
    const actions: Action<Evenement>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (evenement) => handleEdit(evenement)
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (evenement) => handleDelete(evenement.idEvenement)
        }
    ];

    const handleDelete = async (id: number) => {
        if (window.confirm(t.common.confirmDelete)) {
            await deleteEvenement(id);
        }
    };

    const handleEdit = (evenement: Evenement) => {
        setEditingEvenement(evenement);
        setIsModalOpen(true);
    };

    const handleCreateNew = () => {
        setEditingEvenement(null);
        setIsModalOpen(true);
    };

    const handleSubmitCreate = async (formData: any) => {
        setCreating(true);
        try {
            let success: boolean;
            if (editingEvenement) {
                success = await updateEvenement(editingEvenement.idEvenement, formData);
            } else {
                success = await createEvenement(formData);
            }

            if (success) {
                setIsModalOpen(false);
                setEditingEvenement(null);
                await refreshEvenements();
            }
        } catch (error) {
            console.error('Erreur opération événement:', error);
        } finally {
            setCreating(false);
        }
    };

    return (
        <div className="evenement-manager">
            <DataTable
                title="Événements"
                data={evenements}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={false}
                error={error}
                onRefresh={refreshEvenements}
                onCreateNew={handleCreateNew}
                createButtonLabel="Nouvel événement"
                showEntriesSelector={true}
                showPagination={true}
            />

            <CreateEvenementModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingEvenement(null);
                }}
                onSubmit={handleSubmitCreate}
                loading={creating}
                evenement={editingEvenement}
            />
        </div>
    );
};