import { useState } from 'react';
import { Button } from '../../parametres/common/Button';
import { useTranslation } from '../../../hooks/useTranslation';
import type { PeriodeOuverte } from '../../../types/campagne/campagneTypes';
import '../../styles/modal.css';

interface CloturerPeriodeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (idPeriode: number) => Promise<boolean>;
    periode: PeriodeOuverte | null;
    loading?: boolean;
}

export const CloturerPeriodeModal = ({
    isOpen,
    onClose,
    onConfirm,
    periode,
    loading = false
}: CloturerPeriodeModalProps) => {
    const { t } = useTranslation();
    const [confirmLoading, setConfirmLoading] = useState(false);

    const handleConfirm = async () => {
        if (!periode) return;

        setConfirmLoading(true);
        try {
            const success = await onConfirm(periode.idPeriode);
            if (success) {
                onClose();
            }
        } finally {
            setConfirmLoading(false);
        }
    };

    if (!isOpen || !periode) return null;

    // Formater la date
    const formatDate = (dateString: string | null) => {
        if (!dateString) return 'Non défini';
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    // Vérifier si c'est la période de travail courante
    const isPeriodeCourante = periode.ptravail === 1;

    return (
        <div className="modal-overlay">
            <div className="modal" style={{ maxWidth: '500px' }}>
                <div className="modal-header">
                    <h2>Clôturer une période</h2>
                    <button className="modal-close" onClick={onClose}>×</button>
                </div>

                <div className="modal-content">
                    <div className="confirmation-message">
                        <p>Êtes-vous sûr de vouloir clôturer la période suivante ?</p>

                        <div className="periode-details">
                            <div className="detail-row">
                                <span className="detail-label">Période :</span>
                                <span className="detail-value">{periode.periodeLabel}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Mois :</span>
                                <span className="detail-value">{periode.mois}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Début :</span>
                                <span className="detail-value">{formatDate(periode.debut)}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Fin :</span>
                                <span className="detail-value">{formatDate(periode.fin)}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Statut :</span>
                                <span className={`status-badge ${isPeriodeCourante ? 'current' : 'open'}`}>
                                    {isPeriodeCourante ? 'Période courante' : 'Ouverte'}
                                </span>
                            </div>
                        </div>

                        <div className="warning-box">
                            {isPeriodeCourante ? (
                                <>
                                    ⚠️ <strong>Attention :</strong> Cette période est actuellement la période de travail courante.
                                    <br />La clôture désactivera la saisie pour tous les utilisateurs.
                                </>
                            ) : (
                                <>
                                    ⚠️ La clôture d'une période empêchera toute nouvelle saisie d'activité.
                                    <br />Assurez-vous que toutes les données ont été validées.
                                </>
                            )}
                        </div>
                    </div>

                    <div className="modal-actions">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            disabled={loading || confirmLoading}
                        >
                            Annuler
                        </Button>
                        <Button
                            type="button"
                            variant="primary"
                            onClick={handleConfirm}
                            loading={loading || confirmLoading}
                            className={isPeriodeCourante ? 'btn-warning' : ''}
                        >
                            Clôturer
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};