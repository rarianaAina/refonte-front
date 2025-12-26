import React, { useState } from 'react';
import { useCampagnes } from '../../../hooks/campagne/useCampagnes';
import CampaignTable from './CampagneTable';
import { CampagneModal } from './CampagneModal';
import { Button } from '../common/Button';
import { Card, CardBody } from '../common/Card';
import { useTranslation } from '../../../hooks/useTranslation';
import type { CreateCampagneData } from '../../../types/campagne/campagneTypes';
import '../../../styles/common.css';
import '../../../styles/campagne.css'

export const Campagne: React.FC = () => {
  const {
    campagnes,
    exercices,
    selectedExercice,
    setSelectedExercice,
    loading,
    exercicesLoading,
    error,
    createCampagne
  } = useCampagnes();

  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleCreateCampagne = async (data: CreateCampagneData): Promise<boolean> => {
    return await createCampagne(data);
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleExerciceChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const exerciceId = parseInt(event.target.value);
    setSelectedExercice(exerciceId);
  };

  // Trouver l'exercice sélectionné
  const selectedExerciceData = exercices.find(e => e.idExercice === selectedExercice);

  // Fonction pour formater le statut
  const getStatutLabel = (statut: number | null): string => {
    switch (statut) {
      case 1: return t.campagne.statusActive;
      case 0: return t.campagne.statusInactive;
      default: return t.campagne.statusUndefined;
    }
  };

  const getStatutClass = (statut: number | null): string => {
    switch (statut) {
      case 1: return 'status-active';
      case 0: return 'status-inactive';
      default: return 'status-undefined';
    }
  };

  if (exercicesLoading) {
    return (
      <div className="campagne-container">
        <div className="loading">
          <div className="loading-spinner"></div>
          {t.common.loading}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="campagne-container">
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
    <div className="campagne-container">
      <div className="campagne-header">
        <h1>{t.campagne.titreCompagne}</h1>
        <Button variant="primary" onClick={openModal}>
          {t.campagne.boutonNouveau}
        </Button>
      </div>

      {/* Section Sélection d'exercice avec Card - Version améliorée */}
      <Card className="mb-10">
        <CardBody>
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-700 m-0">
                {t.campagne.selectionExercice}
              </h2>
            </div>

            <div className="form-select-with-label">
              <div className="form-select form-select-lg">
                <select
                  id="exercice-select"
                  value={selectedExercice || ''}
                  onChange={handleExerciceChange}
                  disabled={exercicesLoading}
                >
                  {exercices.map((exercice) => (
                    <option key={exercice.idExercice} value={exercice.idExercice}>
                      {exercice.annee}
                    </option>
                  ))}
                </select>
              </div>

              {exercicesLoading && (
                <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                  <div className="loading-spinner small"></div>
                  {t.campagne.loadingExercices}
                </div>
              )}
            </div>

          </div>
        </CardBody>
      </Card>

      {/* Affichage du chargement des campagnes */}
      {loading ? (
        <div className="loading">
          <div className="loading-spinner"></div>
          {t.campagne.loadingCampagnes} {selectedExerciceData?.annee}...
        </div>
      ) : (
        <>
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-800">
                {t.campagne.titreCompagne} {selectedExerciceData && `${t.campagne.exercice} ${selectedExerciceData.annee}`}
              </h2>
            </div>
          </div>
          <CampaignTable data={campagnes} />
        </>
      )}

      <CampagneModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onCreateCampagne={handleCreateCampagne}
        exercices={exercices}
        selectedExercice={selectedExercice}
      />
    </div>
  );
};