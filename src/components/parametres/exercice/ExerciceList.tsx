import { useState } from 'react';
import { useExercice } from '../../../hooks/exercice/useExercice';
import { useTranslation } from '../../../hooks/useTranslation';
import { ExerciceForm } from './ExerciceForm';
import { Button } from '../common/Button';
import '../../../styles/exercice.css';

export const ExerciceList = () => {
  const {
    exercices,
    loading,
    saving,
    error,
    ouvrirExercice,
    fermerExercice,
    loadExercices
  } = useExercice();

  const { t } = useTranslation();
  const [showForm, setShowForm] = useState(false);
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Fonction pour formater la date
  const formatDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return t.common.invalidDate;
      }
      return date.toLocaleDateString('fr-FR');
    } catch (error) {
      console.error('Date invalide:', dateString);
      return t.common.invalidDate;
    }
  };

  // Fonction pour déterminer le statut de l'exercice
  const getStatutExercice = (statut: number | null): { label: string; className: string } => {
    switch (statut) {
      case 1:
        return { label: t.exercice.statusOpen, className: 'ouvert' };
      case 0:
        return { label: t.exercice.statusClosed, className: 'ferme' };
      case null:
      default:
        return { label: t.exercice.statusCreated, className: 'cree' };
    }
  };

  // Fonction pour déterminer quelles actions sont disponibles
  const getActionsDisponibles = (statut: number | null) => {
    switch (statut) {
      case 1: // Ouvert
        return { peutFermer: true, peutOuvrir: false, peutGenerer: true };
      case 0: // Fermé
        return { peutFermer: false, peutOuvrir: true, peutGenerer: true };
      case null: // Créé
      default:
        return { peutFermer: false, peutOuvrir: true, peutGenerer: true };
    }
  };

  const handleFormSuccess = async () => {
    setShowForm(false);
    // Recharger la liste pour afficher le nouvel exercice
    await loadExercices();
  };

  const handleOuvrir = async (id: number) => {
    const result = await ouvrirExercice(id);
    if (result.success) {
      alert(t.exercice.successOpen);
      // Recharger la liste pour mettre à jour le statut
      await loadExercices();
    } else {
      alert(`${t.common.error}: ${result.message}`);
    }
  };

  const handleFermer = async (id: number) => {
    const result = await fermerExercice(id);
    if (result.success) {
      alert(t.exercice.successClose);
      // Recharger la liste pour mettre à jour le statut
      await loadExercices();
    } else {
      alert(`${t.common.error}: ${result.message}`);
    }
  };

  // Pagination
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = startIndex + entriesPerPage;
  const currentExercices = exercices.slice(startIndex, endIndex);
  const totalPages = Math.ceil(exercices.length / entriesPerPage);

  if (loading) {
    return (
      <div className="exercice-container">
        <div className="loading">
          <div className="loading-spinner"></div>
          {t.common.loading}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="exercice-container">
        <div className="error-message">
          {t.common.error}: {error}
          <Button variant="primary" onClick={() => window.location.reload()}>
            {t.common.retry}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="exercice-container">
      <div className="header-actions">
        <h1>{t.exercice.titreExercice}</h1>
        <Button
          variant="primary"
          onClick={() => setShowForm(true)}
          disabled={saving}
          loading={saving}
        >
          {saving ? t.exercice.creating : t.exercice.boutonNouveau}
        </Button>
      </div>

      {showForm && (
        <ExerciceForm
          onClose={() => setShowForm(false)}
          onSuccess={handleFormSuccess}
        />
      )}

      <div className="table-container">
        <div className="table-header">
          <div className="entries-selector">
            <span>{t.common.show}</span>
            <select
              value={entriesPerPage}
              onChange={(e) => setEntriesPerPage(Number(e.target.value))}
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            <span>{t.common.entries}</span>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>
                <input type="checkbox" /> {t.exercice.titreExercice}
              </th>
              <th>{t.exercice.titreDebut}</th>
              <th>{t.exercice.titreFin}</th>
              <th>{t.exercice.titreStatut}</th>
              <th>{t.organisation.titreAction}</th>
            </tr>
          </thead>
          <tbody>
            {currentExercices.map((exercice) => {
              const statutInfo = getStatutExercice(exercice.statut);
              const actions = getActionsDisponibles(exercice.statut);

              return (
                <tr key={exercice.idExercice}>
                  <td>
                    <input type="checkbox" /> {exercice.annee}
                  </td>
                  <td>{formatDate(exercice.debut)}</td>
                  <td>{formatDate(exercice.fin)}</td>
                  <td>
                    <span className={`status-badge ${statutInfo.className}`}>
                      {statutInfo.label}
                    </span>
                  </td>
                  <td className="actions">
                    {actions.peutOuvrir && (
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => handleOuvrir(exercice.idExercice)}
                        title={t.exercice.tooltipOpen}
                        disabled={saving}
                      >
                        {t.exercice.actionOpen}
                      </Button>
                    )}
                    {actions.peutFermer && (
                      <Button
                        variant="warning"
                        size="sm"
                        onClick={() => handleFermer(exercice.idExercice)}
                        title={t.exercice.tooltipClose}
                        disabled={saving}
                      >
                        {t.exercice.actionClose}
                      </Button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="table-footer">
          <div className="entries-info">
            {t.common.showing} {startIndex + 1} {t.common.to} {Math.min(endIndex, exercices.length)} {t.common.of} {exercices.length} {t.common.entries}
          </div>
          <div className="pagination">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1 || saving}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              {t.common.previous}
            </Button>
            <span>{t.common.page} {currentPage}</span>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === totalPages || saving}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              {t.common.next}
            </Button>
          </div>
        </div>
      </div>

      {/* Message pendant la sauvegarde */}
      {saving && (
        <div className="saving-indicator">
          {t.common.updating}
        </div>
      )}
    </div>
  );
};