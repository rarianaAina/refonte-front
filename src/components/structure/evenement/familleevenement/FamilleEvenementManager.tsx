import { useState } from 'react';
import { DataTable } from '../../../common/DataTable';
import type { Column, Action } from '../../../common/DataTable';
import { useFamille } from '../../../../hooks/structure/evenement/familleevenement/useFamilleEvenement';
import type { FamilleData } from '../../../../types/structure/evenement/familleevenement/familleEvenementTypes'; // Changé: bon import
import { useTranslation } from '../../../../hooks/useTranslation';
import { CreateFamilleModal } from './CreateFamilleEvenement';

export const FamilleManager = () => {
    const {
        familles,
        loading,
        error,
        deleteFamille,
        updateFamille,
        refreshFamilles,
        createFamille
    } = useFamille(); // Changé: useFamille() au lieu de useFamilles()

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [creating, setCreating] = useState(false);
    const [editingFamille, setEditingFamille] = useState<FamilleData | null>(null); // Changé: FamilleData

    // Colonnes du tableau
    const columns: Column<FamilleData>[] = [
        {
            key: 'idFamilleNature',
            label: 'ID'
        },
        {
            key: 'nomFamille',
            label: 'Nom Famille'
        },
        {
            key: 'plafond',
            label: 'Plafond'
        }
    ];

    // Actions pour chaque ligne
    const actions: Action<FamilleData>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (famille) => handleEdit(famille)
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (famille) => handleDelete(famille.idFamilleNature) // Changé: idFamilleNature
        }
    ];

    const handleDelete = async (id: number) => { // Changé: id: number
        if (window.confirm(t.common.confirmDelete)) {
            await deleteFamille(id);
        }
    };

    const handleEdit = (famille: FamilleData) => { // Changé: typo corrigée
        setEditingFamille(famille);
        setIsModalOpen(true);
    };

    const handleCreateNew = () => {
        setEditingFamille(null); // Réinitialiser l'édition
        setIsModalOpen(true);
    };

    const handleSubmitCreate = async (formData: any) => {
        setCreating(true);
        try {
            let success;
            if (editingFamille) {
                // Mode édition
                success = await updateFamille(editingFamille.idFamilleNature, formData);
            } else {
                // Mode création
                success = await createFamille(formData);
            }

            if (success) {
                setIsModalOpen(false);
                setEditingFamille(null);
                await refreshFamilles();
            }
        } catch (error) {
            console.error('Erreur opération famille:', error);
        } finally {
            setCreating(false);
        }
    };

    return (
        <div className="famille-manager">
            {/* <div className="content-header">
                <h3>Familles</h3>
            </div> */}

            <DataTable
                title="Famille d'évènement"
                data={familles}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={false}
                error={error}
                onRefresh={refreshFamilles}
                onCreateNew={handleCreateNew}
                createButtonLabel="Nouvelle"
                showEntriesSelector={true}
                showPagination={true}
            />

            <CreateFamilleModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingFamille(null);
                }}
                onSubmit={handleSubmitCreate}
                loading={creating}
                famille={editingFamille}
            />
        </div>
    );
};