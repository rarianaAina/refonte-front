import { useState, useEffect } from 'react';
import { Button } from '../../parametres/common/Button';
import { useTranslation } from '../../../hooks/useTranslation';
import type { Activite, UpdateActiviteData } from '../../../types/structure/initialisationsolde/activiteTypes';
import '../../../styles/modal.css';

interface EditActiviteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (id: number, data: UpdateActiviteData) => void;
    loading?: boolean;
    activite: Activite | null;
}

export const EditActiviteModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    activite
}: EditActiviteModalProps) => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState<UpdateActiviteData>({
        reliquat: 0,
        exercice: new Date().getFullYear()
    });

    // Initialiser le formulaire avec les données de l'activité
    useEffect(() => {
        if (activite) {
            setFormData({
                reliquat: activite.reliquat || 0,
                exercice: activite.exercice || new Date().getFullYear()
            });
        }
    }, [activite, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (activite) {
            onSubmit(activite.idActivite, formData);
        }
    };

    const handleClose = () => {
        onClose();
    };

    const handleChange = (field: keyof UpdateActiviteData, value: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    if (!isOpen || !activite) return null;

    const currentYear = new Date().getFullYear();
    const yearOptions = Array.from({ length: 10 }, (_, i) => currentYear - i);

    return (
        <div className="modal-overlay">
            <div className="modal" style={{ maxWidth: '500px' }}>
                <div className="modal-header">
                    <h2>Modifier l'activité</h2>
                    <button className="modal-close" onClick={handleClose}>×</button>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-scrollable">
                        {/* Informations en lecture seule */}
                        <div className="form-group">
                            <label>Matricule</label>
                            <div className="readonly-field">{activite.matricule}</div>
                        </div>

                        <div className="form-group">
                            <label>Nom et Prénoms</label>
                            <div className="readonly-field">{activite.nomPrenoms}</div>
                        </div>

                        {/* Année (exercice) */}
                        <div className="form-group">
                            <label htmlFor="exercice">Année</label>
                            <select
                                id="exercice"
                                value={formData.exercice}
                                onChange={(e) => handleChange('exercice', parseInt(e.target.value))}
                                required
                                disabled={loading}
                            >
                                {yearOptions.map((year) => (
                                    <option key={year} value={year}>
                                        {year}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Reliquat */}
                        <div className="form-group">
                            <label htmlFor="reliquat" className="required">Reliquat *</label>
                            <input
                                id="reliquat"
                                type="number"
                                step="0.5"
                                min="0"
                                max="100"
                                value={formData.reliquat}
                                onChange={(e) => handleChange('reliquat', parseFloat(e.target.value) || 0)}
                                placeholder="Reliquat"
                                required
                                disabled={loading}
                            />
                            <small>Valeur en jours (0.5 = demi-jour)</small>
                        </div>

                        {/* Affichage du reliquat actuel pour référence */}
                        <div className="current-reliquat">
                            <span>Reliquat actuel : <strong>{activite.reliquat} jours</strong></span>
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
                            disabled={formData.reliquat < 0}
                        >
                            Valider
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};