import { useState } from 'react';
import { useExercice } from '../../../hooks/exercice/useExercice';
import { useTranslation } from '../../../hooks/useTranslation';
import '../../../styles/exercice-modal.css';

interface ExerciceFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export const ExerciceForm = ({ onClose, onSuccess }: ExerciceFormProps) => {
  const { createExercice, saving } = useExercice();
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    annee: '',
    dateDebut: '',
    dateFin: ''
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    // Validation de l'année
    const annee = parseInt(formData.annee);
    if (!formData.annee || isNaN(annee) || annee < 1900 || annee > 9999) {
      newErrors.annee = t.exercice.errorAnnee;
    }

    // Validation des dates
    if (!formData.dateDebut) {
      newErrors.dateDebut = t.exercice.errorDateDebutRequired;
    }

    if (!formData.dateFin) {
      newErrors.dateFin = t.exercice.errorDateFinRequired;
    }

    // Validation que la date de fin est après la date de début
    if (formData.dateDebut && formData.dateFin) {
      const debut = new Date(formData.dateDebut);
      const fin = new Date(formData.dateFin);

      // if (fin <= debut) {
      //   newErrors.dateFin = t.exercice.errorDateFinAfterDebut;
      // }

      // Validation des limites SQL Server
      const minDate = new Date('1753-01-01');
      const maxDate = new Date('9999-12-31');

      if (debut < minDate || debut > maxDate) {
        newErrors.dateDebut = t.exercice.errorDateRange;
      }

      if (fin < minDate || fin > maxDate) {
        newErrors.dateFin = t.exercice.errorDateRange;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const result = await createExercice(formData);
    if (result.success) {
      onSuccess();
    } else {
      alert(`${t.common.error}: ${result.message}`);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Effacer l'erreur du champ quand l'utilisateur modifie
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  // Générer l'année en cours par défaut
  const currentYear = new Date().getFullYear();

  return (
    <div className="exercice-modal-overlay">
      <div className="exercice-modal-content">
        <div className="exercice-modal-header">
          <h2>{t.exercice.titreDefinitionPeriode}</h2>
          <button className="exercice-close-button" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="exercice-modal-form">
          <div className="exercice-form-group">
            <label htmlFor="annee">{t.exercice.labelAnnee}*</label>
            <input
              id="annee"
              type="number"
              value={formData.annee}
              onChange={(e) => handleChange('annee', e.target.value)}
              placeholder={currentYear.toString()}
              min="1900"
              max="9999"
              required
            />
            {errors.annee && <span className="exercice-error-message">{errors.annee}</span>}
          </div>

          <div className="exercice-form-group">
            <label htmlFor="dateDebut">{t.exercice.labelDateDebut}*</label>
            <input
              id="dateDebut"
              type="date"
              value={formData.dateDebut}
              onChange={(e) => handleChange('dateDebut', e.target.value)}
              min="1753-01-01"
              max="9999-12-31"
              required
            />
            <span className="exercice-date-format">{t.exercice.dateFormat}</span>
            {errors.dateDebut && <span className="exercice-error-message">{errors.dateDebut}</span>}
          </div>

          <div className="exercice-form-group">
            <label htmlFor="dateFin">{t.exercice.labelDateFin}*</label>
            <input
              id="dateFin"
              type="date"
              value={formData.dateFin}
              onChange={(e) => handleChange('dateFin', e.target.value)}
              min="1753-01-01"
              max="9999-12-31"
              required
            />
            <span className="exercice-date-format">{t.exercice.dateFormat}</span>
            {errors.dateFin && <span className="exercice-error-message">{errors.dateFin}</span>}
          </div>

          <div className="exercice-warning-message">
            {t.exercice.warningPeriodeOuverte}
          </div>

          <div className="exercice-form-actions">
            <button type="submit" className="exercice-btn-primary" disabled={saving}>
              {saving ? t.common.saving : t.common.enregistrer}
            </button>
            <button type="button" className="exercice-btn-secondary" onClick={onClose}>
              {t.common.annuler}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};