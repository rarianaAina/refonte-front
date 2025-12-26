import { useState } from 'react';
import { DataTable } from '../../../components/common/DataTable';
import type { Column, Action } from '../../../components/common/DataTable';
import { useSanctions } from '../../../hooks/structure/sanction/useSanctions';
import type { Sanction } from '../../../types/structure/sanction/sanctionTypes';
import { useTranslation } from '../../../hooks/useTranslation';
import { CreateSanctionModal } from './CreateSanctionModal';

export const SanctionManager = () => {
    const {
        sanctions,
        loading,
        error,
        deleteSanction,
        refreshSanctions,
        createSanction,
        updateSanction
    } = useSanctions();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSanction, setEditingSanction] = useState<Sanction | null>(null);
    const [creating, setCreating] = useState(false);

    // Colonnes du tableau
    const columns: Column<Sanction>[] = [
        {
            key: 'codeSanction',
            label: 'Code'
        },
        {
            key: 'intitule',
            label: 'Intitulé'
        },
        {
            key: 'intituleType',
            label: 'Type'
        },
        // {
        //     key: 'validite',
        //     label: 'Validité (jours)'
        // },
        // {
        //     key: 'duree',
        //     label: 'Durée (jours)'
        // },
        // {
        //     key: 'impactPaie',
        //     label: 'Impact paie',
        //     render: (sanction) => {
        //         const hasImpact = sanction.impactPaie === 1;
        //         return (
        //             <span className={`badge ${hasImpact ? 'badge-danger' : 'badge-secondary'}`}>
        //                 {hasImpact ? 'Oui' : 'Non'}
        //             </span>
        //         );
        //     }
        // },
        // {
        //     key: 'impactAbsence',
        //     label: 'Impact absence',
        //     render: (sanction) => {
        //         const hasImpact = sanction.impactAbsence === 1;
        //         console.log(hasImpact)
        //         return (
        //             <span className={`badge ${hasImpact ? 'badge-danger' : 'badge-secondary'}`}>
        //                 {hasImpact ? 'Oui' : 'Non'}
        //             </span>
        //         );
        //     }
        // }
    ];

    // Actions pour chaque ligne
    const actions: Action<Sanction>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (sanction) => handleEdit(sanction)
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (sanction) => handleDelete(sanction.idSanction)
        }
    ];

    const handleDelete = async (id: number) => {
        if (window.confirm(t.common.confirmDelete)) {
            await deleteSanction(id);
        }
    };

    const handleEdit = (sanction: Sanction) => {
        setEditingSanction(sanction);
        setIsModalOpen(true);
    };

    const handleCreateNew = () => {
        setEditingSanction(null);
        setIsModalOpen(true);
    };

    const handleSubmitCreate = async (formData: any) => {
        setCreating(true);
        try {
            let success: boolean;
            if (editingSanction) {
                success = await updateSanction(editingSanction.idSanction, formData);
            } else {
                success = await createSanction(formData);
            }

            if (success) {
                setIsModalOpen(false);
                setEditingSanction(null);
                await refreshSanctions();
            }
        } catch (error) {
            console.error('Erreur opération sanction:', error);
        } finally {
            setCreating(false);
        }
    };

    return (
        <div className="sanction-manager">
            <DataTable
                title="Sanctions / Bonifications"
                data={sanctions}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={false}
                error={error}
                onRefresh={refreshSanctions}
                onCreateNew={handleCreateNew}
                createButtonLabel="Nouvelle sanction"
                showEntriesSelector={true}
                showPagination={true}
            />

            <CreateSanctionModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingSanction(null);
                }}
                onSubmit={handleSubmitCreate}
                loading={creating}
                sanction={editingSanction}
            />
        </div>
    );
};