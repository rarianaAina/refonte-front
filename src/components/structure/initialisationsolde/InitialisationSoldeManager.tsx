import { useState } from 'react';
import { DataTable } from '../../../components/common/DataTable';
import type { Column, Action } from '../../../components/common/DataTable';
import { useActivites } from '../../../hooks/structure/initialisationsolde/useActivites';
import type { Activite } from '../../../types/structure/initialisationsolde/activiteTypes';
import { useTranslation } from '../../../hooks/useTranslation';
import { ActiviteFiltersComponent } from './InitialisationFiltres';
import { EditActiviteModal } from './InitialisationSoldeModal';
import '../../../styles/initialisationsolde.css';

export const ActiviteManager = () => {
    const {
        activites,
        loading,
        error,
        saving,
        stats,
        filters,
        updateActivite,
        applyFilters,
        resetFilters,
        refreshActivites
    } = useActivites();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingActivite, setEditingActivite] = useState<Activite | null>(null);

    // Colonnes du tableau
    const columns: Column<Activite>[] = [
        {
            key: 'matricule',
            label: 'Matricule'
        },
        {
            key: 'nomPrenoms',
            label: 'Nom et Prénoms'
        },
        {
            key: 'reliquat',
            label: 'Reliquat',
            render: (activite) => (
                <span className={`reliquat-value ${activite.reliquat > 0 ? 'positive' : 'zero'}`}>
                    {activite.reliquat} jours
                </span>
            )
        },
        {
            key: 'exercice',
            label: 'Exercice'
        }
    ];

    // Actions pour chaque ligne
    const actions: Action<Activite>[] = [
        {
            label: 'Modifier',
            variant: 'outline',
            icon: '✏️',
            onClick: (activite) => handleEdit(activite)
        }
    ];

    const handleEdit = (activite: Activite) => {
        setEditingActivite(activite);
        setIsModalOpen(true);
    };

    const handleSubmitEdit = async (id: number, formData: any) => {
        try {
            const success = await updateActivite(id, formData);
            if (success) {
                setIsModalOpen(false);
                setEditingActivite(null);
            }
        } catch (error) {
            console.error('Erreur lors de la modification:', error);
        }
    };

    const handleExport = () => {
        // Logique d'export à implémenter
        console.log('Export des activités', activites);
    };

    return (
        <div className="activite-manager">
            {/* Header avec titre et boutons */}
            <div className="activite-header">
                <h2>Liste des activités</h2>
                <div className="header-actions">
                    <button
                        className="btn btn-outline"
                        onClick={handleExport}
                        disabled={loading}
                    >
                        📊 Exporter
                    </button>
                </div>
            </div>

            {/* Statistiques */}
            {stats && (
                <div className="activite-stats">
                    <div className="stat-card">
                        <div className="stat-label">Total reliquat</div>
                        <div className="stat-value">{stats.totalReliquat.toFixed(1)} jours</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-label">Moyenne reliquat</div>
                        <div className="stat-value">{stats.moyenneReliquat.toFixed(1)} jours</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-label">Nombre d'employés</div>
                        <div className="stat-value">{stats.count}</div>
                    </div>
                </div>
            )}

            {/* Filtres */}
            <div className="filters-section">
                <ActiviteFiltersComponent
                    onApplyFilters={applyFilters}
                    onResetFilters={resetFilters}
                    initialFilters={filters}
                />
            </div>

            {/* Tableau des activités */}
            <DataTable
                title=""
                data={activites}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={saving}
                error={error}
                onRefresh={refreshActivites}
                onCreateNew={() => { }} // Pas de création ici
                createButtonLabel=""
                showEntriesSelector={true}
                showPagination={true}
                emptyMessage="Aucune activité trouvée avec les filtres sélectionnés"
            />

            {/* Modal d'édition */}
            <EditActiviteModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingActivite(null);
                }}
                onSubmit={handleSubmitEdit}
                loading={saving}
                activite={editingActivite}
            />
        </div>
    );
};