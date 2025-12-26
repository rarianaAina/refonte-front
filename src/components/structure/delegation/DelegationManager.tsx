import { useState, useEffect } from 'react';
import { DataTable } from '../../common/DataTable';
import type { Column, Action } from '../../common/DataTable';
import { useDelegation } from '../../../hooks/structure/delegation/useDelegation';
import type { Delegation } from '../../../types/structure/delegation/delegationTypes';
import { useTranslation } from '../../../hooks/useTranslation';
import { CreateDelegationModal } from './CreateDelegationModal';
import '../../../styles/delegation.css'
import Button from '../../parametres/common/Button';

export const DelegationManager = () => {
    const {
        delegations,
        salaries,
        departements,
        loading,
        loadingData,
        saving,
        error,
        refreshDelegations,
        createDelegation,
        updateDelegation,
        deleteDelegation,
        toggleDelegationStatus,
        getDelegationDisplayName
    } = useDelegation();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingDelegation, setEditingDelegation] = useState<Delegation | null>(null);

    // Filtres
    const [selectedDepartement, setSelectedDepartement] = useState<number>(0);
    const [selectedDelegue, setSelectedDelegue] = useState<number>(0);
    const [periodeDebutFilter, setPeriodeDebutFilter] = useState<string>('');
    const [periodeFinFilter, setPeriodeFinFilter] = useState<string>('');

    // Formater la date
    const formatDate = (dateString: string): string => {
        if (!dateString) return '-';
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('fr-FR', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
            });
        } catch {
            return dateString;
        }
    };

    // Obtenir les informations du département d'un salarié
    const getSalarieDepartement = (idSalarie: number): number | undefined => {
        const salarie = salaries.find(s => s.idSalarie === idSalarie);
        return salarie?.idDepartement;
    };

    // Filtrer les délégations
    const filteredDelegations = delegations.filter(delegation => {
        // Trouver le département du délégué
        const delegueDepartement = getSalarieDepartement(delegation.idSalarieDelegue);

        // Filtre par département
        if (selectedDepartement > 0 && delegueDepartement !== selectedDepartement) {
            return false;
        }

        // Filtre par délégué
        if (selectedDelegue > 0 && delegation.idSalarieDelegue !== selectedDelegue) {
            return false;
        }

        // Filtre par période début
        if (periodeDebutFilter) {
            const filterDate = new Date(periodeDebutFilter);
            const delegationDate = new Date(delegation.periodeDebut);
            if (delegationDate < filterDate) return false;
        }

        // Filtre par période fin
        if (periodeFinFilter) {
            const filterDate = new Date(periodeFinFilter);
            const delegationDate = new Date(delegation.periodeFin);
            if (delegationDate > filterDate) return false;
        }

        return true;
    });

    // Colonnes du tableau
    const columns: Column<Delegation>[] = [
        // {
        //     key: 'actif',
        //     label: t.delegation.statut,
        //     render: (value: number, row: Delegation) => {
        //         const displayInfo = getDelegationDisplayName(row);
        //         const cedant = salaries.find(s => s.idSalarie === value);
        //         return (
        //             <div>
        //                 {/* <div className="font-medium">{cedant?.matricule || 'N/A'}</div> */}
        //                 <div className="text-sm text-gray-500">{displayInfo.}</div>
        //             </div>
        //         );
        //     }
        // },
        {
            key: 'idSalarieCedant',
            label: t.delegation.cedant,
            render: (value: number, row: Delegation) => {
                const displayInfo = getDelegationDisplayName(row);
                const cedant = salaries.find(s => s.idSalarie === value);
                return (
                    <div>
                        {/* <div className="font-medium">{cedant?.matricule || 'N/A'}</div> */}
                        <div className="text-sm text-gray-500">{displayInfo.cedant}</div>
                    </div>
                );
            }
        },
        {
            key: 'idSalarieDelegue',
            label: t.delegation.delegue,
            render: (value: number, row: Delegation) => {
                const displayInfo = getDelegationDisplayName(row);
                const delegue = salaries.find(s => s.idSalarie === value);
                return (
                    <div>
                        {/* <div className="font-medium">{delegue?.matricule || 'N/A'}</div> */}
                        <div className="text-sm text-gray-500">{displayInfo.delegue}</div>
                        {/* <div className="text-xs text-blue-500">{row.mailDelegue}</div> */}
                    </div>
                );
            }
        },
        // {
        //     key: 'idEtape',
        //     label: t.delegation.etape,
        //     render: (value: number, row: Delegation) => {
        //         const displayInfo = getDelegationDisplayName(row);
        //         return (
        //             <div>
        //                 <div className="font-medium">{displayInfo.etape}</div>
        //                 <div className="text-xs text-gray-400">ID: {value}</div>
        //             </div>
        //         );
        //     }
        // },
        {
            key: 'periodeDebut',
            label: t.delegation.dateDebut,
            render: (value: string) => formatDate(value)
        },
        {
            key: 'periodeFin',
            label: t.delegation.dateFin,
            render: (value: string) => formatDate(value)
        }
    ];

    // Actions pour chaque ligne
    const actions: Action<Delegation>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (delegation) => handleEdit(delegation)
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (delegation) => handleDelete(delegation.idDelegation)
        }
    ];

    const handleToggleStatus = async (id: number, currentStatus: number) => {
        await toggleDelegationStatus(id, currentStatus);
    };

    const handleDelete = async (id: number) => {
        if (window.confirm(t.common.confirmDelete)) {
            await deleteDelegation(id);
        }
    };

    const handleEdit = (delegation: Delegation) => {
        setEditingDelegation(delegation);
        setIsModalOpen(true);
    };

    const handleCreateNew = () => {
        setEditingDelegation(null);
        setIsModalOpen(true);
    };

    const handleSubmit = async (formData: any) => {
        // Préparer les données avec gestion des null
        const submissionData = {
            ...formData,
            nomDelegue: formData.nomDelegue || undefined,
            nomCedant: formData.nomCedant || undefined,
            nomEtape: formData.nomEtape || undefined
        };

        if (editingDelegation) {
            // Mode édition
            await updateDelegation(editingDelegation.idDelegation, submissionData);
        } else {
            // Mode création
            await createDelegation(submissionData);
        }

        setIsModalOpen(false);
        setEditingDelegation(null);
        await refreshDelegations();
    };

    const clearFilters = () => {
        setSelectedDepartement(0);
        setSelectedDelegue(0);
        setPeriodeDebutFilter('');
        setPeriodeFinFilter('');
    };

    return (
        <div className="delegation-manager">
            <div className="delegation-content-header">
                <h3>{t.delegation.title}</h3>
                <p className="delegation-subtitle">{t.delegation.subtitle}</p>
                <div className="delegation-module-content">
                    {t.delegation.module}: {t.delegation.listTitle}
                </div>
            </div>

            {/* Filtres */}
            <div className="filters-grid">
                {/* Filtre département */}
                <div className="filter-group">
                    <label className="filter-label">{t.delegation.departement}</label>
                    <select
                        value={selectedDepartement}
                        onChange={(e) => setSelectedDepartement(Number(e.target.value))}
                        className="filter-select"
                        disabled={loadingData}
                    >
                        <option value={0}>{t.delegation.allDepartements}</option>
                        {departements.map(dept => (
                            <option key={dept.idDepartement} value={dept.idDepartement}>
                                {dept.intitule} ({dept.code})
                            </option>
                        ))}
                    </select>
                </div>

                {/* Filtre délégué */}
                <div className="filter-group">
                    <label className="filter-label">{t.delegation.delegue}</label>
                    <select
                        value={selectedDelegue}
                        onChange={(e) => setSelectedDelegue(Number(e.target.value))}
                        className="filter-select"
                        disabled={loadingData}
                    >
                        <option value={0}>{t.delegation.allDelegues}</option>
                        {salaries.map(salarie => (
                            <option key={salarie.idSalarie} value={salarie.idSalarie}>
                                {salarie.matricule} - {salarie.nom} {salarie.prenom}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Filtre période début */}
                <div className="filter-group">
                    <label className="filter-label">{t.delegation.fromDate}</label>
                    <input
                        type="datetime-local"
                        value={periodeDebutFilter}
                        onChange={(e) => setPeriodeDebutFilter(e.target.value)}
                        className="filter-input"
                        disabled={loadingData}
                    />
                </div>

                {/* Filtre période fin */}
                <div className="filter-group">
                    <label className="filter-label">{t.delegation.toDate}</label>
                    <input
                        type="datetime-local"
                        value={periodeFinFilter}
                        onChange={(e) => setPeriodeFinFilter(e.target.value)}
                        className="filter-input"
                        disabled={loadingData}
                    />
                </div>
                <Button
                    className='bouton-clear-filter'
                    onClick={clearFilters}
                    disabled={loadingData}
                >
                    {t.common.clearFilters}
                </Button>

            </div>

            {/* Tableau des délégations */}
            <DataTable
                title=""
                data={filteredDelegations}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={saving}
                error={error}
                onRefresh={refreshDelegations}
                onCreateNew={handleCreateNew}
                createButtonLabel={t.delegation.newButton}
                showEntriesSelector={true}
                showPagination={true}
                defaultEntriesPerPage={10}
            />

            <CreateDelegationModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingDelegation(null);
                }}
                onSubmit={handleSubmit}
                loading={saving}
                delegation={editingDelegation}
                salaries={salaries}
            />
        </div>
    );
};