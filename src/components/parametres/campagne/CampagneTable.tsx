import React from 'react';
import { useTranslation } from '../../../hooks/useTranslation';
import type { CampaignMonth } from '../../../types/campagne/campagneTypes';

interface CampaignTableProps {
  data: CampaignMonth[];
}

const CampagneTable: React.FC<CampaignTableProps> = ({ data }) => {
  const { t } = useTranslation();

  const getStatusLabel = (statut: number | null): string => {
    switch (statut) {
      case 1: return t.campagne.statusActive;
      case 0: return t.campagne.statusInactive;
      default: return t.campagne.statusUndefined;
    }
  };

  const getStatusClass = (statut: number | null): string => {
    switch (statut) {
      case 1: return 'status-active';
      case 0: return 'status-inactive';
      default: return 'status-undefined';
    }
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  if (data.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="empty-state-title">{t.campagne.noCampaignsFound}</h3>
        <p className="empty-state-description">
          {t.campagne.noCampaignsDescription}
        </p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>{t.campagne.exerciseYear}</th>
            <th>{t.campagne.titreMois}</th>
            <th>{t.campagne.titreDebut}</th>
            <th>{t.campagne.titreFin}</th>
            <th>{t.campagne.labelNombreSemaine}</th>
            <th>{t.exercice.titreStatut}</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.idPeriode}>
              <td className="font-semibold">{item.anneeExercice}</td>
              <td>{item.mois}</td>
              <td>{formatDate(item.debut)}</td>
              <td>{formatDate(item.fin)}</td>
              <td className="text-center">{item.nbSem}</td>
              <td>
                <span className={`badge ${getStatusClass(item.statut)}`}>
                  {getStatusLabel(item.statut)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CampagneTable;