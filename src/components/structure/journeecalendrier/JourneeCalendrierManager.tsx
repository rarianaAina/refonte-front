import { useState } from 'react';
import { DataTable } from '../../common/DataTable';
import type { Column, Action } from '../../common/DataTable';
import { useJourneesCalendrier } from '../../../hooks/structure/journeecalendrier/useJourneeCalendrier';
import type { JourneeCalendrier } from '../../../types/structure/journeecalendrier/journeeCalendrierTypes';
import { useTranslation } from '../../../hooks/useTranslation';
import { CreateJourneeCalendrierModal } from './CreateJourneeCalendrierModal';

export const JourneeCalendrierManager = () => {
    const {
        journees,
        loading,
        error,
        deleteJournee,
        updateJournee,
        refreshJournees,
        createJournee
    } = useJourneesCalendrier();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [creating, setCreating] = useState(false);
    const [editingJournee, setEditingJournee] = useState<JourneeCalendrier | null>(null);

    // Formater l'heure pour l'affichage
    const formatHeure = (heure: string): string => {
        if (!heure) return '-';
        return heure.substring(0, 5); // Afficher seulement HH:MM
    };

    // Convertir number en boolean pour l'affichage
    const formatJour = (valeur: number): string => {
        return valeur === 1 ? '✓' : '✗';
    };

    // Colonnes du tableau
    const columns: Column<JourneeCalendrier>[] = [
        {
            key: 'code',
            label: 'Nom'
        },
        {
            key: 'jourDebut',
            label: 'Heure début',
            render: (value: string) => formatHeure(value)
        },
        {
            key: 'jourFin',
            label: 'Heure fin',
            render: (value: string) => formatHeure(value)
        }
    ];

    // Actions pour chaque ligne
    const actions: Action<JourneeCalendrier>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (journee) => handleEdit(journee)
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (journee) => handleDelete(journee.idJournee)
        }
    ];

    const handleDelete = async (id: number) => {
        if (window.confirm(t.common.confirmDelete)) {
            await deleteJournee(id);
        }
    };

    const handleEdit = (journee: JourneeCalendrier) => {
        setEditingJournee(journee);
        setIsModalOpen(true);
    };

    const handleCreateNew = () => {
        setIsModalOpen(true);
    };

    const handleSubmitCreate = async (formData: any) => {
        setCreating(true);
        try {
            let success: boolean;

            if (editingJournee) {

                success = await updateJournee(editingJournee.idJournee, formData);
            } else {

                success = await createJournee(formData);
            }
            if (success) {
                setIsModalOpen(false);
                await refreshJournees();
            }
        } catch (error) {
            console.error('Erreur création:', error);
        } finally {
            setCreating(false);
        }
    };

    return (
        <div className="journee-calendrier-manager">
            {/* <div className="content-header">
                <h3>Journées Calendrier</h3>
            </div> */}

            <DataTable
                title="Journées Calendrier"
                data={journees}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={false}
                error={error}
                onRefresh={refreshJournees}
                onCreateNew={handleCreateNew}
                createButtonLabel="Nouvelle journée"
                showEntriesSelector={true}
                showPagination={true}
            />

            {/* Modal de création */}
            <CreateJourneeCalendrierModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleSubmitCreate}
                loading={creating}
                journee={editingJournee}
            />
        </div>
    );
};