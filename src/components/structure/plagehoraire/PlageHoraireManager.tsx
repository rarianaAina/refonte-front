import { useState } from 'react';
import { DataTable } from '../../common/DataTable';
import type { Column, Action } from '../../common/DataTable';
import { usePlagesHoraire } from '../../../hooks/structure/plagehoraire/usePlagesHoraire';
import type { PlageHoraire } from '../../../types/structure/plagehoraire/plageHoraireTypes';
import { useTranslation } from '../../../hooks/useTranslation';
import { CreatePlageHoraireModal } from './CreatePlageHoraireModal';

export const PlageHoraireManager = () => {
    const {
        plages,
        loading,
        error,
        deletePlage,
        updatePlage,
        refreshPlages,
        createPlage
    } = usePlagesHoraire();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [creating, setCreating] = useState(false);
    const [editingPlage, setEditingPlage] = useState<PlageHoraire | null>(null);

    // Formater l'heure pour l'affichage
    const formatHeure = (heure: string): string => {
        if (!heure || heure === '00:00:00') return '-';
        return heure.substring(0, 5); // HH:MM
    };

    // Colonnes du tableau
    const columns: Column<PlageHoraire>[] = [
        {
            key: 'code',
            label: 'Code'
        },
        {
            key: 'e1',
            label: 'E1',
            render: (value: string) => formatHeure(value)
        },
        {
            key: 's1',
            label: 'S1',
            render: (value: string) => formatHeure(value)
        },
        {
            key: 'e2',
            label: 'E2',
            render: (value: string) => formatHeure(value)
        },
        {
            key: 's2',
            label: 'S2',
            render: (value: string) => formatHeure(value)
        },
        {
            key: 'e3',
            label: 'E3',
            render: (value: string) => formatHeure(value)
        },
        {
            key: 's3',
            label: 'S3',
            render: (value: string) => formatHeure(value)
        },
        {
            key: 'e4',
            label: 'E4',
            render: (value: string) => formatHeure(value)
        },
        {
            key: 's4',
            label: 'S4',
            render: (value: string) => formatHeure(value)
        },
        {
            key: 'pause',
            label: 'Pause',
            render: (value: number) => value ? `${value} min` : '-'
        }
    ];

    // Actions pour chaque ligne
    const actions: Action<PlageHoraire>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (plage) => handleEdit(plage)
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (plage) => handleDelete(plage.idPlageHoraire)
        }
    ];

    const handleDelete = async (id: number) => {
        if (window.confirm(t.common.confirmDelete)) {
            await deletePlage(id);
        }
    };

    const handleEdit = (plage: PlageHoraire) => {
        setEditingPlage(plage);
        setIsModalOpen(true);
    };

    const handleCreateNew = () => {
        setIsModalOpen(true);
    };

    const handleSubmitCreate = async (formData: any) => {
        setCreating(true);
        try {
            let success: boolean;

            if (editingPlage) {
                // Mode ÉDITION: utiliser updateGroupe
                success = await updatePlage(editingPlage.idPlageHoraire, formData);
            } else {
                // Mode CRÉATION: utiliser createGroupe
                success = await createPlage(formData);
            }
            if (success) {
                setIsModalOpen(false);
                await refreshPlages();
            }
        } catch (error) {
            console.error('Erreur création:', error);
        } finally {
            setCreating(false);
        }
    };

    return (
        <div className="plage-horaire-manager">
            {/* <div className="content-header">
                <h3>Plages Horaires</h3>
            </div> */}

            <DataTable
                title="Plages Horaires"
                data={plages}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={false}
                error={error}
                onRefresh={refreshPlages}
                onCreateNew={handleCreateNew}
                createButtonLabel="Nouvelle plage horaire"
                showEntriesSelector={true}
                showPagination={true}
            />

            <CreatePlageHoraireModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleSubmitCreate}
                loading={creating}
                plage={editingPlage}
            />
        </div>
    );
};