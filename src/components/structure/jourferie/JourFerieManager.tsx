import { useState } from 'react';
import { DataTable } from '../../common/DataTable';
import type { Column, Action } from '../../common/DataTable';
import { useJourFerie } from '../../../hooks/structure/jourferie/useJourFerie';
import type { JourFerie } from '../../../types/structure/jourferie/jourFerieTypes';
import { useTranslation } from '../../../hooks/useTranslation';
import { CreateJourFerieModal } from './CreateJourFerieModal';

export const JourFerieManager = () => {
    const {
        joursFeries,
        loading,
        saving,
        error,
        refreshJoursFeries,
        createJourFerie,
        updateJourFerie,
        deleteJourFerie
    } = useJourFerie();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingJourFerie, setEditingJourFerie] = useState<JourFerie | null>(null);

    // Formater la date pour l'affichage
    const formatDate = (dateString: string): string => {
        if (!dateString) return '-';
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('fr-FR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            });
        } catch {
            return dateString;
        }
    };

    // Formater les horaires
    const formatTime = (timeString: string): string => {
        if (!timeString) return '-';
        return timeString.substring(0, 5); // Affiche seulement HH:MM
    };

    // Formater le taux
    const formatTaux = (taux: number): string => {
        return `${taux}%`;
    };

    // Colonnes du tableau
    const columns: Column<JourFerie>[] = [
        {
            key: 'date',
            label: t.jourFerie.date,
            render: (value: string) => formatDate(value)
        },
        {
            key: 'intitule',
            label: t.jourFerie.intitule,
            render: (value: string) => (
                <span className="font-medium text-gray-900">
                    {value}
                </span>
            )
        },
        {
            key: 'demi',
            label: t.jourFerie.demiJournee,
            render: (value: number) => (
                <span className={`badge ${value === 1 ? 'badge-info' : 'badge-outline'}`}>
                    {value === 1 ? t.jourFerie.halfDay : t.jourFerie.fullDay}
                </span>
            )
        },
        {
            key: 'chome',
            label: t.jourFerie.chome,
            render: (value: number) => (
                <span className={`badge ${value === 1 ? 'badge-success' : 'badge-outline'}`}>
                    {value === 1 ? t.jourFerie.chomeYes : t.jourFerie.chomeNo}
                </span>
            )
        },
        {
            key: 'taux',
            label: t.jourFerie.taux,
            render: (value: number) => (
                <span className="badge badge-gray">
                    {formatTaux(value)}
                </span>
            )
        },
        {
            key: 'h1',
            label: t.jourFerie.h1,
            render: (value: string) => formatTime(value)
        },
        {
            key: 'h2',
            label: t.jourFerie.h2,
            render: (value: string) => formatTime(value)
        }
    ];

    // Actions pour chaque ligne
    const actions: Action<JourFerie>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (jourFerie) => handleEdit(jourFerie)
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (jourFerie) => handleDelete(jourFerie.idFerie)
        }
    ];

    const handleDelete = async (id: number) => {
        if (window.confirm(t.common.confirmDelete)) {
            await deleteJourFerie(id);
        }
    };

    const handleEdit = (jourFerie: JourFerie) => {
        setEditingJourFerie(jourFerie);
        setIsModalOpen(true);
    };

    const handleCreateNew = () => {
        setEditingJourFerie(null);
        setIsModalOpen(true);
    };

    const handleSubmit = async (formData: any) => {
        let success: boolean;

        if (editingJourFerie) {
            // Mode édition
            success = await updateJourFerie(editingJourFerie.idFerie, formData);
        } else {
            // Mode création
            success = await createJourFerie(formData);
        }

        if (success) {
            setIsModalOpen(false);
            setEditingJourFerie(null);
            await refreshJoursFeries();
        }
    };

    return (
        <div className="jour-ferie-manager">
            <div className="content-header">
                <h3>{t.jourFerie.title}</h3>
                <p className="text-gray-600">{t.jourFerie.subtitle}</p>
            </div>

            <DataTable
                title={t.jourFerie.tableTitle}
                data={joursFeries}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={saving}
                error={error}
                onRefresh={refreshJoursFeries}
                onCreateNew={handleCreateNew}
                createButtonLabel={t.jourFerie.newButton}
                showEntriesSelector={true}
                showPagination={true}
                defaultEntriesPerPage={10}
            />

            <CreateJourFerieModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingJourFerie(null);
                }}
                onSubmit={handleSubmit}
                loading={saving}
                jourFerie={editingJourFerie}
            />
        </div>
    );
};