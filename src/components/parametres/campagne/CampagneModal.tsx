import React, { useState, useEffect } from 'react';
import { useTranslation } from '../../../hooks/useTranslation';
import type { CreateCampagneData } from '../../../types/campagne/campagneTypes';
import type { Exercice } from '../../../types/exercice/exerciceTypes';
import { Button } from '../common/Button';
import { semaineApi } from '../../../services/semaine/semaineApi';
import { exerciceApi } from '../../../services/exercice/exerciceApi';
import '../../../styles/campagne-modal.css';

interface CampagneModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateCampagne: (data: CreateCampagneData) => Promise<boolean>;
}

export const CampagneModal: React.FC<CampagneModalProps> = ({
  isOpen,
  onClose,
  onCreateCampagne
}) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<CreateCampagneData>({
    idExercice: 0,
    mois: '',
    debut: '',
    fin: '',
    nbSem: 0,
    semD: 0,
    semF: 0,
    periodeLabel: ''
  });
  const [exercices, setExercices] = useState<Exercice[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [exercicesLoading, setExercicesLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [apiError, setApiError] = useState<string>('');

  // Fonction pour générer le periodeLabel
  const generatePeriodeLabel = (mois: string, idExercice: number): string => {
    if (!mois || !idExercice) return '';

    const exercice = exercices.find(ex => ex.idExercice === idExercice);
    const annee = exercice ? exercice.annee.toString() : '';

    return `${mois} ${annee}`;
  };

  // Mettre à jour le periodeLabel quand le mois ou l'exercice change
  useEffect(() => {
    const periodeLabel = generatePeriodeLabel(formData.mois, formData.idExercice);
    setFormData(prev => ({
      ...prev,
      periodeLabel
    }));
  }, [formData.mois, formData.idExercice, exercices]);

  // Charger la liste des exercices au montage du composant
  useEffect(() => {
    const fetchExercices = async () => {
      if (isOpen) {
        setExercicesLoading(true);
        try {
          const exercicesData = await exerciceApi.getAllExercices();
          setExercices(exercicesData);

          if (exercicesData.length > 0 && formData.idExercice === 0) {
            setFormData(prev => ({
              ...prev,
              idExercice: exercicesData[0].idExercice
            }));
          }
        } catch (error) {
          console.error('❌ Erreur lors du chargement des exercices:', error);
          setApiError(t.campagne.errorLoadExercices);
        } finally {
          setExercicesLoading(false);
        }
      }
    };

    fetchExercices();
  }, [isOpen]);

  // Appel à l'API pour calculer les semaines quand les dates changent
  useEffect(() => {
    const fetchSemaineInfo = async () => {
      if (formData.debut && formData.fin) {
        setApiLoading(true);
        setApiError('');

        try {
          const semaineInfo = await semaineApi.getSemaineInfo(formData.debut, formData.fin);

          setFormData(prev => ({
            ...prev,
            nbSem: semaineInfo.nbSemaines,
            semD: semaineInfo.premiereSemaine,
            semF: semaineInfo.derniereSemaine
          }));
          setApiError('');
        } catch (error) {
          console.error('❌ Erreur lors de l\'appel API infosemaine:', error);
          setApiError(error instanceof Error ? error.message : t.common.unknownError);
          resetCalculatedValues();
        } finally {
          setApiLoading(false);
        }
      } else {
        resetCalculatedValues();
        setApiError('');
      }
    };

    const resetCalculatedValues = () => {
      setFormData(prev => ({
        ...prev,
        nbSem: 0,
        semD: 0,
        semF: 0
      }));
    };

    const timeoutId = setTimeout(() => {
      fetchSemaineInfo();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [formData.debut, formData.fin]);

  const handleInputChange = (field: keyof CreateCampagneData, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const safeParseInt = (value: string): number => {
    const parsed = parseInt(value);
    return isNaN(parsed) ? 0 : parsed;
  };

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.idExercice || formData.idExercice === 0) {
      newErrors.idExercice = t.campagne.errorExerciceRequired;
    }

    if (!formData.mois) {
      newErrors.mois = t.campagne.errorMonthRequired;
    }

    if (!formData.debut) {
      newErrors.debut = t.campagne.errorStartDateRequired;
    }

    if (!formData.fin) {
      newErrors.fin = t.campagne.errorEndDateRequired;
    }

    if (formData.debut && formData.fin) {
      const start = new Date(formData.debut);
      const end = new Date(formData.fin);

      if (end <= start) {
        newErrors.fin = t.campagne.errorEndDateAfterStart;
      }
    }

    if (formData.nbSem <= 0) {
      newErrors.nbSem = t.campagne.errorWeeksPositive;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const success = await onCreateCampagne(formData);

      if (success) {
        onClose();
        resetForm();
      } else {
        alert(t.campagne.errorCreate);
      }
    } catch (error) {
      console.error('❌ Erreur lors de la création:', error);
      alert(t.campagne.errorCreate);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      idExercice: exercices.length > 0 ? exercices[0].idExercice : 0,
      mois: '',
      debut: '',
      fin: '',
      nbSem: 0,
      semD: 0,
      semF: 0,
      periodeLabel: ''
    });
    setApiError('');
  };

  const handleClose = () => {
    onClose();
    resetForm();
    setErrors({});
  };

  if (!isOpen) return null;

  return (
    <div className="campagne-modal-overlay">
      <div className="campagne-modal-content">
        <div className="campagne-modal-header">
          <h2>{t.campagne.newCampaign}</h2>
          <button className="campagne-close-button" onClick={handleClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="campagne-modal-form">
          <div className="campagne-form-grid">
            <div className="campagne-form-group">
              <label htmlFor="idExercice">{t.exercice.titreExercice}*</label>
              <select
                id="idExercice"
                value={formData.idExercice}
                onChange={(e) => handleInputChange('idExercice', safeParseInt(e.target.value))}
                required
                disabled={exercicesLoading}
              >
                <option value={0}>
                  {exercicesLoading ? t.common.loading : t.campagne.selectExercice}
                </option>
                {exercices.map((exercice) => (
                  <option key={exercice.idExercice} value={exercice.idExercice}>
                    {exercice.annee} {exercice.statut === 1 ? `(${t.campagne.statusActive})` : ''}
                  </option>
                ))}
              </select>
              {errors.idExercice && <span className="error-message">{errors.idExercice}</span>}
              {exercicesLoading && <small>{t.campagne.loadingExercices}</small>}
            </div>

            <div className="campagne-form-group">
              <label htmlFor="mois">{t.campagne.titreMois}*</label>
              <select
                id="mois"
                value={formData.mois}
                onChange={(e) => handleInputChange('mois', e.target.value)}
                required
              >
                <option value="">{t.campagne.selectMonth}</option>
                <option value="Janvier">Janvier</option>
                <option value="Février">Février</option>
                <option value="Mars">Mars</option>
                <option value="Avril">Avril</option>
                <option value="Mai">Mai</option>
                <option value="Juin">Juin</option>
                <option value="Juillet">Juillet</option>
                <option value="Août">Août</option>
                <option value="Septembre">Septembre</option>
                <option value="Octobre">Octobre</option>
                <option value="Novembre">Novembre</option>
                <option value="Décembre">Décembre</option>
              </select>
              {errors.mois && <span className="error-message">{errors.mois}</span>}
            </div>

            <div className="campagne-form-group">
              <label htmlFor="debut">{t.campagne.labelDateDebut}*</label>
              <input
                type="date"
                id="debut"
                value={formData.debut}
                onChange={(e) => handleInputChange('debut', e.target.value)}
                required
              />
              {errors.debut && <span className="error-message">{errors.debut}</span>}
            </div>

            <div className="campagne-form-group">
              <label htmlFor="fin">{t.campagne.labelDateFin}*</label>
              <input
                type="date"
                id="fin"
                value={formData.fin}
                onChange={(e) => handleInputChange('fin', e.target.value)}
                required
              />
              {errors.fin && <span className="error-message">{errors.fin}</span>}
            </div>

            <input
              type="hidden"
              value={formData.periodeLabel}
            />

            <div style={{ display: 'none' }}>
              <div className="campagne-form-group">
                <label htmlFor="nbSem">{t.campagne.labelNombreSemaine}</label>
                <input
                  type="number"
                  id="nbSem"
                  value={formData.nbSem}
                  readOnly
                />
              </div>
            </div>
          </div>

          <div style={{
            marginTop: '10px',
            padding: '8px',
            background: '#e9f7ef',
            borderRadius: '4px',
            fontSize: '14px',
            border: '1px solid #d1f2eb'
          }}>
            <strong>{t.campagne.generatedPeriod}:</strong> {formData.periodeLabel || t.campagne.selectMonthExercice}
          </div>

          <div className="campagne-modal-actions">
            <Button
              variant="outline"
              onClick={handleClose}
              disabled={loading || apiLoading || exercicesLoading}
            >
              {t.common.annuler}
            </Button>
            <Button
              type="submit"
              variant="primary"
              loading={loading}
              disabled={loading || apiLoading || exercicesLoading || formData.nbSem === 0 || formData.idExercice === 0}
            >
              {loading ? t.campagne.creating : t.campagne.createCampaign}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};