import { useState } from 'react';
import { DataTable } from '../../../components/common/DataTable';
import type { Column, Action } from '../../../components/common/DataTable';
import { useGestionPeriodes } from '../../../hooks/traitement/ouverture/useGestionPeriodes';
import type { CampaignMonth } from '../../../types/campagne/campagneTypes';
import { useTranslation } from '../../../hooks/useTranslation';
import { OuvrirPeriodeModal } from './OuvrirPeriodeModal';
import '../../../styles/campagne.css';

export const OuverturePeriodeManager = () => {
    const {
        periodesFermees,
        loadingFermees,
        error,
        ouvrirPeriode,
        refreshPeriodes
    } = useGestionPeriodes();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPeriode, setSelectedPeriode] = useState<CampaignMonth | null>(null);
    const [actionLoading, setActionLoading] = useState(false);

    // Colonnes pour les périodes fermées
    const columns: Column<CampaignMonth>[] = [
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
            render: () => (
                <span className="status-badge closed">Fermée</span>
            )
        }
    ];

    // Actions pour ouvrir une période
    const actions: Action<CampaignMonth>[] = [
        {
            label: 'Ouvrir',
            variant: 'success',
            icon: '🔓',
            onClick: (periode) => handleOpenPeriode(periode)
        }
    ];

    const handleOpenPeriode = (periode: CampaignMonth) => {
        setSelectedPeriode(periode);
        setIsModalOpen(true);
    };

    const handleConfirmOpen = async (idPeriode: number) => {
        setActionLoading(true);
        try {
            const success = await ouvrirPeriode(idPeriode);
            return success;
        } catch (error) {
            console.error('Erreur ouverture période:', error);
            return false;
        } finally {
            setActionLoading(false);
        }
    };

    return (
        <div className="ouverture-periode-manager">
            <div className="page-header">
                <h2>Ouverture des périodes</h2>
                <p className="page-description">
                    Sélectionnez une période fermée pour l'ouvrir et permettre la saisie des activités.
                </p>
            </div>

            <DataTable
                title="Périodes disponibles pour ouverture"
                data={periodesFermees}
                columns={columns}
                actions={actions}
                loading={loadingFermees}
                saving={actionLoading}
                error={error}
                onRefresh={refreshPeriodes}
                onCreateNew={() => { }}
                createButtonLabel=""
                showEntriesSelector={true}
                showPagination={true}
                emptyMessage="Aucune période disponible pour ouverture"
            />

            <OuvrirPeriodeModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setSelectedPeriode(null);
                }}
                onConfirm={handleConfirmOpen}
                periode={selectedPeriode}
                loading={actionLoading}
            />
        </div>
    );
};