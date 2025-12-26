import { useState } from 'react';
import { DataTable } from '../../../common/DataTable';
import type { Column, Action } from '../../../common/DataTable';
import { useConges } from '../../../../hooks/traitement/activite/saisie/useConge';
import type { Conge } from '../../../../types/traitement/activite/saisie/congeTypes';
import { useTranslation } from '../../../../hooks/useTranslation';
import { CongeModal } from './CreateCongeModal';
import '../../../styles/conge-specific.css';

export const CongeListManager = () => {
    const {
        conges,
        loading,
        error,
        saving,
        createConge,
        updateConge,
        deleteConge,
        refreshConges
    } = useConges();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingConge, setEditingConge] = useState<Conge | null>(null);
    const [modalMode, setModalMode] = useState<'nouveau' | 'en-masse' | 'modification'>('nouveau');

    // Colonnes du tableau
    const columns: Column<Conge>[] = [
        {
            key: 'matricule',
            label: 'Matricule',
            className: 'conge-table-matricule'
        },
        {
            key: 'dateDebut',
            label: 'Date début',
            render: (conge) => {
                const date = new Date(conge.dateDebut);
                return date.toLocaleDateString('fr-FR');
            },
            className: 'conge-table-date-debut'
        },
        {
            key: 'dateFin',
            label: 'Date fin',
            render: (conge) => {
                if (!conge.dateFin) return '-';
                const date = new Date(conge.dateFin);
                return date.toLocaleDateString('fr-FR');
            },
            className: 'conge-table-date-fin'
        },
        {
            key: 'dureeJours',
            label: 'Durée (jours)',
            className: 'conge-table-duree-jours'
        },
        {
            key: 'statut',
            label: 'Statut',
            render: (conge) => {
                const statut = conge.statut || 'en_attente';
                let className = 'conge-statut-badge ';
                let text = '';

                switch (statut) {
                    case 'valide':
                        className += 'conge-statut-valide';
                        text = 'Validé';
                        break;
                    case 'rejete':
                        className += 'conge-statut-rejete';
                        text = 'Rejeté';
                        break;
                    default:
                        className += 'conge-statut-attente';
                        text = 'En attente';
                }

                return <span className={className}>{text}</span>;
            },
            className: 'conge-table-statut'
        }
    ];

    // Actions pour chaque ligne
    const actions: Action<Conge>[] = [
        {
            label: 'Modifier',
            variant: 'outline',
            icon: '✏️',
            onClick: (conge) => handleEdit(conge),
            className: 'conge-action-modifier'
        },
        {
            label: 'Supprimer',
            variant: 'danger',
            icon: '🗑️',
            onClick: (conge) => handleDelete(conge.idConge!),
            className: 'conge-action-supprimer'
        }
    ];

    const handleDelete = async (id: number) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer ce congé ?')) {
            await deleteConge(id);
        }
    };

    const handleEdit = (conge: Conge) => {
        setEditingConge(conge);
        setModalMode('modification');
        setIsModalOpen(true);
    };

    const handleCreateNew = (mode: 'nouveau' | 'en-masse' = 'nouveau') => {
        setEditingConge(null);
        setModalMode(mode);
        setIsModalOpen(true);
    };

    const handleSubmit = async (formData: any) => {
        try {
            let result;
            if (editingConge && editingConge.idConge) {
                result = await updateConge(editingConge.idConge, formData);
            } else {
                result = await createConge(formData);
            }

            if (result) {
                setIsModalOpen(false);
                setEditingConge(null);
                await refreshConges();
            }
            return result;
        } catch (error) {
            console.error('Erreur opération congé:', error);
            return null;
        }
    };

    const getTableTitle = () => {
        return 'Liste des congés';
    };

    return (
        <div className="conge-list-manager-container">
            <div className="conge-list-header-section">
                <h2 className="conge-list-main-title">Gestion des congés</h2>
                <div className="conge-list-actions-section">
                    <div className="conge-btn-group-wrapper">
                        <button
                            className="conge-btn-primary-action"
                            onClick={() => handleCreateNew('nouveau')}
                            disabled={loading || saving}
                        >
                            Nouveau
                        </button>
                        <button
                            className="conge-btn-secondary-action"
                            onClick={() => handleCreateNew('en-masse')}
                            disabled={loading || saving}
                        >
                            En masse
                        </button>
                    </div>
                </div>
            </div>

            <DataTable
                title={getTableTitle()}
                data={conges}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={saving}
                error={error}
                onRefresh={refreshConges}
                onCreateNew={() => handleCreateNew('nouveau')}
                createButtonLabel=""
                showEntriesSelector={true}
                showPagination={true}
                emptyMessage="Aucun congé trouvé"
                className="conge-data-table-wrapper"
            />

            <CongeModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingConge(null);
                }}
                onSubmit={handleSubmit}
                loading={saving}
                conge={editingConge}
                mode={modalMode}
            />
        </div>
    );
};