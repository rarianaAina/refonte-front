import React, { useEffect } from 'react';
import { useTranslation } from '../../../hooks/useTranslation';
import type { CampaignFormData } from '../../../types/campagne/campagneTypes';
import { calculateWeeksBetweenDates } from '../../../utils/dateCalculations';

interface CampaignFormProps {
  formData: CampaignFormData;
  onFormDataChange: (data: CampaignFormData) => void;
  onSubmit: (data: CampaignFormData) => void;
  onGenerateCalendar: () => void;
  onCancel: () => void;
}

const CampagneForm: React.FC<CampaignFormProps> = ({
  formData,
  onFormDataChange,
  onSubmit,
  onGenerateCalendar,
  onCancel
}) => {
  const { t } = useTranslation();

  // Calcul automatique du nombre de semaines quand les dates changent
  useEffect(() => {
    if (formData.debut && formData.fin) {
      const weeks = calculateWeeksBetweenDates(formData.debut, formData.fin);
      onFormDataChange({
        ...formData,
        nbSem: weeks
      });
    }
  }, [formData.debut, formData.fin]);

  const handleInputChange = (field: keyof CampaignFormData, value: string | number) => {
    onFormDataChange({
      ...formData,
      [field]: value
    });
  };

  const safeParseInt = (value: string): number => {
    const parsed = parseInt(value);
    return isNaN(parsed) ? 0 : parsed;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="campaign-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="idExercice">{t.exercice.titreExercice}*</label>
          <input
            type="number"
            id="idExercice"
            value={formData.idExercice}
            onChange={(e) => handleInputChange('idExercice', safeParseInt(e.target.value))}
            min="2000"
            max="2100"
            required
          />
        </div>

        <div className="form-group">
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
        </div>

        <div className="form-group">
          <label htmlFor="debut">{t.campagne.labelDateDebut}*</label>
          <input
            type="date"
            id="debut"
            value={formData.debut}
            onChange={(e) => handleInputChange('debut', e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="fin">{t.campagne.labelDateFin}*</label>
          <input
            type="date"
            id="fin"
            value={formData.fin}
            onChange={(e) => handleInputChange('fin', e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="nbSem">{t.campagne.labelNombreSemaine} ({t.campagne.autoCalculated})</label>
          <input
            type="number"
            id="nbSem"
            value={formData.nbSem}
            readOnly
            className="readonly-input"
          />
          <small>{t.campagne.calculatedFromDates}</small>
        </div>

        <div className="form-group">
          <label htmlFor="semaineDebut">{t.campagne.labelSemaineDebut}</label>
          <input
            type="text"
            id="semaineDebut"
            value={formData.semaineDebut}
            onChange={(e) => handleInputChange('semaineDebut', e.target.value)}
            placeholder={t.campagne.weekPlaceholder}
          />
        </div>

        <div className="form-group">
          <label htmlFor="semaineFin">{t.campagne.labelSemaineFin}</label>
          <input
            type="text"
            id="semaineFin"
            value={formData.semaineFin}
            onChange={(e) => handleInputChange('semaineFin', e.target.value)}
            placeholder={t.campagne.weekPlaceholder}
          />
        </div>

        <div className="form-group">
          <label htmlFor="periode">{t.campagne.labelPeriode}</label>
          <input
            type="text"
            id="periode"
            value={formData.periode}
            onChange={(e) => handleInputChange('periode', e.target.value)}
            placeholder={t.campagne.periodPlaceholder}
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {t.common.enregistrer}
        </button>
        <button
          type="button"
          className="btn btn-outline"
          onClick={onCancel}
        >
          {t.common.annuler}
        </button>
      </div>
    </form>
  );
};

export default CampagneForm;