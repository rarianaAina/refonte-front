import { useState } from 'react';
import { Button } from '../../parametres/common/Button';
import { useTranslation } from '../../../hooks/useTranslation';
import type { CampaignMonth } from '../../../types/campagne/campagneTypes';
import '../../../styles/modal.css';

interface OuvrirPeriodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (idPeriode: number) => Promise<boolean>;
  periode: CampaignMonth | null;
  loading?: boolean;
}

export const OuvrirPeriodeModal = ({
  isOpen,
  onClose,
  onConfirm,
  periode,
  loading = false
}: OuvrirPeriodeModalProps) => {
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
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal" style={{ maxWidth: '500px' }}>
        <div className="modal-header">
          <h2>Ouvrir une période</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-content">
          <div className="confirmation-message">
            <p>Êtes-vous sûr de vouloir ouvrir la période suivante ?</p>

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
                <span className="detail-label">Semaines :</span>
                <span className="detail-value">{periode.nbSem} semaines</span>
              </div>
            </div>

            <div className="warning-box">
              L'ouverture d'une période permet aux utilisateurs de saisir leurs activités.
            </div>
          </div>

          <div
            className="modal-actions"
            style={{
              backgroundColor: 'red',
              minHeight: '100px', // Force une hauteur
              position: 'relative'
            }}
          >
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading || confirmLoading}
              style={{
                color: 'black',
                backgroundColor: 'yellow',
                height: '40px',
                padding: '10px 20px',
                border: '2px solid black',
                position: 'absolute', // Force le positionnement
                top: '10px',
                left: '10px',
                zIndex: 1000
              }}
            >
              Annuler
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={handleConfirm}
              loading={loading || confirmLoading}
              style={{
                color: 'white',
                backgroundColor: 'blue',
                height: '40px',
                padding: '10px 20px',
                border: '2px solid black',
                position: 'absolute',
                top: '10px',
                left: '150px',
                zIndex: 1000
              }}
            >
              Ouvrir
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};