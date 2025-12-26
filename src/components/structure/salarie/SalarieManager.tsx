import { useState } from 'react';
import { DataTable } from '../../common/DataTable';
import type { Column, Action } from '../../common/DataTable';
import { useSalaries } from '../../../hooks/structure/salarie/useSalarie';
import type { Salarie } from '../../../types/structure/salarie/salarieTypes';
import { useTranslation } from '../../../hooks/useTranslation';
import { CreateSalarieModal } from './CreateSalarieModal';

export const SalarieManager = () => {
    const {
        salaries,
        loading,
        error,
        deleteSalarie,
        refreshSalaries,
        createSalarie,
        updateSalarie
    } = useSalaries();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSalarie, setEditingSalarie] = useState<Salarie | null>(null);
    const [creating, setCreating] = useState(false);

    // Colonnes du tableau
    const columns: Column<Salarie>[] = [
        {
            key: 'matriculeSalarie',
            label: 'Matricule'
        },
        {
            key: 'nom',
            label: 'Nom'
        },
        {
            key: 'prenom',
            label: 'Prénom'
        },
        {
            key: 'cin',
            label: 'CIN'
        },
        {
            key: 'telephone',
            label: 'Téléphone'
        }
    ];

    // Actions pour chaque ligne
    const actions: Action<Salarie>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (salarie) => handleEdit(salarie)
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (salarie) => handleDelete(salarie.idSalarie)
        }
    ];

    const handleDelete = async (id: number) => {
        if (window.confirm(t.common.confirmDelete)) {
            await deleteSalarie(id);
        }
    };

    const handleEdit = (salarie: Salarie) => {
        setEditingSalarie(salarie);
        setIsModalOpen(true);
    };

    const handleCreateNew = () => {
        setEditingSalarie(null);
        setIsModalOpen(true);
    };

    const handleSubmitSalarie = async (formData: any) => {
        setCreating(true);
        try {
            let success: boolean;
            if (editingSalarie) {
                console.log(formData);
                success = await updateSalarie(editingSalarie.idSalarie, formData);

            } else {
                success = await createSalarie(formData);
            }

            if (success) {
                setIsModalOpen(false);
                setEditingSalarie(null);
                await refreshSalaries();
            }
        } catch (error) {
            console.error('Erreur opération salarié:', error);
        } finally {
            setCreating(false);
        }
    };

    return (
        <div className="salarie-manager">
            {/* <div className="content-header">
                <h3>Gestion des salariés</h3>
            </div> */}

            <DataTable
                title="Gestion des salariés"
                data={salaries}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={false}
                error={error}
                onRefresh={refreshSalaries}
                onCreateNew={handleCreateNew}
                createButtonLabel="Nouveau salarié"
                showEntriesSelector={true}
                showPagination={true}
            />

            <CreateSalarieModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingSalarie(null);
                }}
                onSubmit={handleSubmitSalarie}
                loading={creating}
                salarie={editingSalarie}
            />
        </div>
    );
};