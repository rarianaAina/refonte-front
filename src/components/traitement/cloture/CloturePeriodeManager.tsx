import { useState } from 'react';
import { DataTable } from '../../../components/common/DataTable';
import type { Column, Action } from '../../../components/common/DataTable';
import { useGestionPeriodes } from '../../../hooks/traitement/ouverture/useGestionPeriodes';
import type { PeriodeOuverte } from '../../../types/campagne/campagneTypes';
import { useTranslation } from '../../../hooks/useTranslation';
import { CloturerPeriodeModal } from './CloturerPeriodeModal';
import '../../styles/campagne.css';

export const CloturePeriodeManager = () => {
    const {
        periodesOuvertes,
        loadingOuvertes,
        error,
        cloturerPeriode,
        refreshPeriodes
    } = useGestionPeriodes();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPeriode, setSelectedPeriode] = useState<PeriodeOuverte | null>(null);
    const [actionLoading, setActionLoading] = useState(false);

    // Colonnes pour les périodes ouvertes
    const columns: Column<PeriodeOuverte>[] = [
        {
            key: 'periodeLabel',
            label: 'Période'
        },
        {
            key: 'mois',
            label: 'Mois'
        },
        {
            key: 'debut',
            label: 'Début',
            render: (periode) => {
                const date = new Date(periode.debut);
                return date.toLocaleDateString('fr-FR');
            }
        },
        {
            key: 'fin',
            label: 'Fin',
            render: (periode) => {
                const date = new Date(periode.fin);
                return date.toLocaleDateString('fr-FR');
            }
        },
        {
            key: 'nbSem',
            label: 'Semaines'
        },
        {
            key: 'statut',
            label: 'Statut',
            render: (periode) => {
                const isCurrent = periode.ptravail === 1;
                return (
                    <span className={`status-badge ${isCurrent ? 'current' : 'open'}`}>
                        {isCurrent ? 'Période courante' : 'Ouverte'}
                    </span>
                );
            }
        }
    ];

    // Actions pour clôturer une période
    const actions: Action<PeriodeOuverte>[] = [
        {
            label: 'Clôturer',
            variant: 'danger',
            icon: '🔒',
            onClick: (periode) => handleClosePeriode(periode)
        }
    ];

    const handleClosePeriode = (periode: PeriodeOuverte) => {
        setSelectedPeriode(periode);
        setIsModalOpen(true);
    };

    const handleConfirmClose = async (idPeriode: number) => {
        setActionLoading(true);
        try {
            const success = await cloturerPeriode(idPeriode);
            return success;
        } catch (error) {
            console.error('Erreur clôture période:', error);
            return false;
        } finally {
            setActionLoading(false);
        }
    };

    return (
        <div className="cloture-periode-manager">
            <div className="page-header">
                <h2>Clôture des périodes</h2>
                <p className="page-description">
                    Sélectionnez une période ouverte pour la clôturer et finaliser la saisie des activités.
                </p>
            </div>

            <DataTable
                title="Périodes ouvertes disponibles pour clôture"
                data={periodesOuvertes}
                columns={columns}
                actions={actions}
                loading={loadingOuvertes}
                saving={actionLoading}
                error={error}
                onRefresh={refreshPeriodes}
                onCreateNew={() => { }} // Pas de création ici
                createButtonLabel=""
                showEntriesSelector={true}
                showPagination={true}
                emptyMessage="Aucune période ouverte disponible"
            />

            <CloturerPeriodeModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setSelectedPeriode(null);
                }}
                onConfirm={handleConfirmClose}
                periode={selectedPeriode}
                loading={actionLoading}
            />
        </div>
    );
};