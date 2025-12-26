import { useState, useEffect } from 'react';
import { Button } from '../../parametres/common/Button';
import { useTranslation } from '../../../hooks/useTranslation';
import '../../../styles/modal.css';
import type { JourFerie } from '../../../types/structure/jourferie/jourFerieTypes';

interface CreateJourFerieModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
    loading?: boolean;
    jourFerie?: JourFerie | null;
}

export const CreateJourFerieModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    jourFerie
}: CreateJourFerieModalProps) => {
    const { t } = useTranslation();

    const [formData, setFormData] = useState({
        idFerie: 0,
        date: '',
        intitule: '',
        demi: 0,
        chome: 0,
        taux: 0,
        h1: '08:00:00',
        h2: '17:00:00'
    });

    // Déterminer si on est en mode édition
    const isEditing = Boolean(jourFerie);

    // Initialiser le formulaire avec les données existantes
    useEffect(() => {
        if (isOpen) {
            if (jourFerie) {
                // Mode édition : pré-remplir avec les données existantes
                // Convertir la date du format ISO au format YYYY-MM-DD pour input type="date"
                const dateObj = new Date(jourFerie.date);
                const formattedDate = dateObj.toISOString().split('T')[0];

                setFormData({
                    idFerie: jourFerie.idFerie,
                    date: formattedDate,
                    intitule: jourFerie.intitule || '',
                    demi: jourFerie.demi || 0,
                    chome: jourFerie.chome || 0,
                    taux: jourFerie.taux || 0,
                    h1: jourFerie.h1 || '08:00:00',
                    h2: jourFerie.h2 || '17:00:00'
                });
            } else {
                // Mode création : formulaire avec valeurs par défaut
                setFormData({
                    idFerie: 0,
                    date: '',
                    intitule: '',
                    demi: 0,
                    chome: 0,
                    taux: 0,
                    h1: '08:00:00',
                    h2: '17:00:00'
                });
            }
        }
    }, [isOpen, jourFerie]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.date && formData.intitule.trim()) {
            // Convertir la date au format ISO avec l'heure locale
            const dateObj = new Date(formData.date);
            const isoDate = dateObj.toISOString();

            const dataToSubmit = {
                ...formData,
                date: isoDate
            };

            onSubmit(dataToSubmit);
        }
    };

    const handleClose = () => {
        onClose();
    };

    const handleChange = (field: string, value: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // Fonction pour formater le temps pour l'affichage
    const formatTimeForInput = (timeString: string): string => {
        if (!timeString) return '';
        return timeString.substring(0, 5); // Pour input type="time"
    };

    // Fonction pour convertir le temps au format HH:MM:SS
    const convertToFullTimeFormat = (timeString: string): string => {
        if (!timeString) return '00:00:00';
        return timeString.length === 5 ? `${timeString}:00` : timeString;
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h2>
                        {isEditing ? t.jourFerie.editTitle : t.jourFerie.createTitle}
                        {isEditing && <span className="edit-indicator"> - {formData.intitule}</span>}
                    </h2>
                    <button className="modal-close" onClick={handleClose}>×</button>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-scrollable">
                        {/* Date */}
                        <div className="form-group">
                            <label htmlFor="date" className="required">
                                {t.jourFerie.date} *
                            </label>
                            <div className="date-input-wrapper">
                                <input
                                    id="date"
                                    type="date"
                                    value={formData.date}
                                    onChange={(e) => handleChange('date', e.target.value)}
                                    required
                                    disabled={loading}
                                    className="date-input"
                                    pattern="\d{4}-\d{2}-\d{2}"
                                />
                                <div className="date-format-hint">
                                    {t.jourFerie.dateFormat}
                                </div>
                            </div>
                        </div>

                        {/* Intitulé */}
                        <div className="form-group">
                            <label htmlFor="intitule" className="required">
                                {t.jourFerie.intitule} *
                            </label>
                            <input
                                id="intitule"
                                type="text"
                                value={formData.intitule}
                                onChange={(e) => handleChange('intitule', e.target.value)}
                                placeholder={t.jourFerie.intitulePlaceholder}
                                required
                                disabled={loading}
                            />
                        </div>

                        {/* Demi-journée */}
                        <div className="form-group">
                            <label className="checkbox-label-large">
                                <input
                                    type="checkbox"
                                    checked={formData.demi === 1}
                                    onChange={(e) => handleChange('demi', e.target.checked ? 1 : 0)}
                                    disabled={loading}
                                />
                                <span className="checkmark"></span>
                                <div>
                                    <span className="checkbox-label-text">{t.jourFerie.demiJournee}</span>
                                    <small className="checkbox-label-description">
                                        {t.jourFerie.demiJourneeHint}
                                    </small>
                                </div>
                            </label>
                        </div>

                        {/* Chômé */}
                        <div className="form-group">
                            <label className="checkbox-label-large">
                                <input
                                    type="checkbox"
                                    checked={formData.chome === 1}
                                    onChange={(e) => handleChange('chome', e.target.checked ? 1 : 0)}
                                    disabled={loading}
                                />
                                <span className="checkmark"></span>
                                <div>
                                    <span className="checkbox-label-text">{t.jourFerie.chome}</span>
                                    <small className="checkbox-label-description">
                                        {t.jourFerie.chomeHint}
                                    </small>
                                </div>
                            </label>
                        </div>

                        {/* Taux */}
                        <div className="form-group">
                            <label htmlFor="taux">
                                {t.jourFerie.taux} (%)
                            </label>
                            <div className="input-with-suffix">
                                <input
                                    id="taux"
                                    type="number"
                                    value={formData.taux}
                                    onChange={(e) => handleChange('taux', parseInt(e.target.value) || 0)}
                                    min="0"
                                    max="100"
                                    step="1"
                                    disabled={loading}
                                    className="text-right"
                                />
                                <span className="input-suffix">%</span>
                            </div>
                            <small className="text-gray-500 text-sm mt-1 block">
                                {t.jourFerie.tauxHint}
                            </small>
                        </div>

                        {/* Horaires */}
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="h1">
                                    {t.jourFerie.h1} (Début)
                                </label>
                                <input
                                    id="h1"
                                    type="time"
                                    value={formatTimeForInput(formData.h1)}
                                    onChange={(e) => handleChange('h1', convertToFullTimeFormat(e.target.value))}
                                    disabled={loading}
                                    step="60"
                                />
                                <small className="text-gray-500 text-sm mt-1 block">
                                    {t.jourFerie.h1Hint}
                                </small>
                            </div>

                            <div className="form-group">
                                <label htmlFor="h2">
                                    {t.jourFerie.h2} (Fin)
                                </label>
                                <input
                                    id="h2"
                                    type="time"
                                    value={formatTimeForInput(formData.h2)}
                                    onChange={(e) => handleChange('h2', convertToFullTimeFormat(e.target.value))}
                                    disabled={loading}
                                    step="60"
                                />
                                <small className="text-gray-500 text-sm mt-1 block">
                                    {t.jourFerie.h2Hint}
                                </small>
                            </div>
                        </div>

                        {/* Aperçu */}
                        <div className="form-preview">
                            <h4 className="form-preview-title">
                                {t.jourFerie.preview}
                            </h4>
                            <div className="preview-card">
                                <div className="preview-row">
                                    <span className="preview-label">{t.jourFerie.date}:</span>
                                    <span className="preview-value">
                                        {formData.date ? new Date(formData.date).toLocaleDateString('fr-FR') : '-'}
                                    </span>
                                </div>
                                <div className="preview-row">
                                    <span className="preview-label">{t.jourFerie.intitule}:</span>
                                    <span className="preview-value">
                                        {formData.intitule || '-'}
                                    </span>
                                </div>
                                <div className="preview-row">
                                    <span className="preview-label">{t.jourFerie.demiJournee}:</span>
                                    <span className="preview-value">
                                        {formData.demi === 1 ? t.jourFerie.halfDay : t.jourFerie.fullDay}
                                    </span>
                                </div>
                                <div className="preview-row">
                                    <span className="preview-label">{t.jourFerie.chome}:</span>
                                    <span className="preview-value">
                                        {formData.chome === 1 ? t.jourFerie.chomeYes : t.jourFerie.chomeNo}
                                    </span>
                                </div>
                                <div className="preview-row">
                                    <span className="preview-label">{t.jourFerie.taux}:</span>
                                    <span className="preview-value">
                                        {formData.taux}%
                                    </span>
                                </div>
                                <div className="preview-row">
                                    <span className="preview-label">{t.jourFerie.h1}:</span>
                                    <span className="preview-value">
                                        {formatTimeForInput(formData.h1)}
                                    </span>
                                </div>
                                <div className="preview-row">
                                    <span className="preview-label">{t.jourFerie.h2}:</span>
                                    <span className="preview-value">
                                        {formatTimeForInput(formData.h2)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="modal-actions">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleClose}
                            disabled={loading}
                        >
                            {t.common.cancel}
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            loading={loading}
                            disabled={!formData.date || !formData.intitule.trim()}
                        >
                            {isEditing ? t.common.save : t.common.create}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};