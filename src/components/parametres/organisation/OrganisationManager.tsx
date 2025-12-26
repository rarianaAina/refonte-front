import { useState } from 'react';
import { DataTable } from '../../common/DataTable';
import type { Column, Action } from '../../common/DataTable';
import { useOrganisations } from '../../../hooks/organisation/useOrganisations';
import type { Organisation } from '../../../types/organisation/organisationTypes';
import { useTranslation } from '../../../hooks/useTranslation';
import { CreateOrganisationModal } from './CreateOrganisationModal';

export const OrganisationManagerParametre = () => {
    const {
        organisations,
        loading,
        error,
        createOrganisation,
        updateOrganisation,
        deleteOrganisation,
        refreshOrganisations
    } = useOrganisations();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [editingOrganisation, setEditingOrganisation] = useState<Organisation | null>(null);

    // Colonnes du tableau
    const columns: Column<Organisation>[] = [
        {
            key: 'idOrganisation',
            label: 'ID'
        },
        {
            key: 'designation',
            label: 'Désignation'
        },
        {
            key: 'intitule',
            label: 'Intitulé'
        }
    ];

    // Actions pour chaque ligne
    const actions: Action<Organisation>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (organisation) => handleEdit(organisation)
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (organisation) => handleDelete(organisation.idOrganisation)
        }
    ];

    const handleDelete = async (id: number) => {
        const organisation = organisations.find(org => org.idOrganisation === id);
        if (organisation && window.confirm(`Êtes-vous sûr de vouloir supprimer l'organisation "${organisation.designation}" ?`)) {
            await deleteOrganisation(id);
            await refreshOrganisations();
        }
    };

    const handleEdit = (organisation: Organisation) => {
        setEditingOrganisation(organisation);
        setIsModalOpen(true);
    };

    const handleCreateNew = () => {
        setEditingOrganisation(null);
        setIsModalOpen(true);
    };

    const handleSubmit = async (formData: any) => {
        setSaving(true);
        try {
            let success: boolean;

            if (editingOrganisation) {
                // Mise à jour
                success = await updateOrganisation(editingOrganisation.idOrganisation, formData);
            } else {
                // Création
                success = await createOrganisation(formData);
            }

            if (success) {
                setIsModalOpen(false);
                setEditingOrganisation(null);
                await refreshOrganisations();
            }
        } catch (error) {
            console.error('Erreur lors de l\'opération:', error);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="organisation-manager">
            <DataTable
                title="Organisations"
                data={organisations}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={false}
                error={error}
                onRefresh={refreshOrganisations}
                onCreateNew={handleCreateNew}
                createButtonLabel="Nouvelle organisation"
                showEntriesSelector={true}
                showPagination={true}
            />

            {/* Modal pour créer/modifier une organisation */}
            <CreateOrganisationModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingOrganisation(null);
                }}
                onSubmit={handleSubmit}
                loading={saving}
                organisation={editingOrganisation}
            />
        </div>
    );
};