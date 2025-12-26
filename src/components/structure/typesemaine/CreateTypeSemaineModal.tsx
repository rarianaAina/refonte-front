import { useState, useEffect } from 'react';
import { Button } from '../../parametres/common/Button';
import { useTranslation } from '../../../hooks/useTranslation';
import '../../../styles/modal.css';
import type { TypeSemaine } from '../../../types/structure/typesemaine/typeSemaineTypes';

interface CreateTypeSemaineModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
    loading?: boolean;
    typeSemaine?: TypeSemaine | null;
}

export const CreateTypeSemaineModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    typeSemaine
}: CreateTypeSemaineModalProps) => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        idRegle: 0,
        nom: '',
        jourTravail: 0,
        jourRepos: 0
    });

    // Déterminer si on est en mode édition
    const isEditing = Boolean(typeSemaine);

    // Initialiser le formulaire avec les données du type de semaine à éditer
    useEffect(() => {
        if (isOpen) {
            if (typeSemaine) {
                // Mode édition : pré-remplir avec les données existantes
                setFormData({
                    idRegle: typeSemaine.idRegle || 0,
                    nom: typeSemaine.nom || '',
                    jourTravail: typeSemaine.jourTravail || 0,
                    jourRepos: typeSemaine.jourRepos || 0
                });
            } else {
                // Mode création : formulaire vide
                setFormData({
                    idRegle: 0,
                    nom: '',
                    jourTravail: 0,
                    jourRepos: 0
                });
            }
        }
    }, [isOpen, typeSemaine]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.nom.trim() && isValidTotal) {
            onSubmit(formData);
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

    // Calcul automatique du total (7 jours)
    const totalJours = formData.jourTravail + formData.jourRepos;
    const isValidTotal = totalJours <= 7;

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h2>
                        {isEditing ? 'Modifier le type de semaine' : 'Nouveau type de semaine'}
                        {isEditing && <span className="edit-indicator"> - {formData.nom}</span>}
                    </h2>
                    <button className="modal-close" onClick={handleClose}>×</button>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-scrollable">
                        {/* Nom */}
                        <div className="form-group">
                            <label htmlFor="nom" className="required">Nom *</label>
                            <input
                                id="nom"
                                type="text"
                                value={formData.nom}
                                onChange={(e) => handleChange('nom', e.target.value)}
                                placeholder="Nom du type de semaine"
                                required
                                disabled={loading}
                                readOnly={isEditing} // Le nom ne devrait pas être modifiable en édition
                            />
                            {isEditing && <small className="hint">Le nom ne peut pas être modifié</small>}
                        </div>

                        {/* Nombre de jour travaillé */}
                        <div className="form-group">
                            <label htmlFor="jourTravail" className="required">Nombre de jour travaillé *</label>
                            <input
                                id="jourTravail"
                                type="number"
                                value={formData.jourTravail}
                                onChange={(e) => handleChange('jourTravail', parseInt(e.target.value) || 0)}
                                min="0"
                                max="7"
                                required
                                disabled={loading}
                            />
                        </div>

                        {/* Nombre de jour repos */}
                        <div className="form-group">
                            <label htmlFor="jourRepos" className="required">Nombre de jour repos *</label>
                            <input
                                id="jourRepos"
                                type="number"
                                value={formData.jourRepos}
                                onChange={(e) => handleChange('jourRepos', parseInt(e.target.value) || 0)}
                                min="0"
                                max="7"
                                required
                                disabled={loading}
                            />
                        </div>

                        {/* Validation du total */}
                        {!isValidTotal && (
                            <div className="form-error">
                                Le total des jours ne peut pas dépasser 7 (actuellement: {totalJours})
                            </div>
                        )}

                        {/* Affichage du total */}
                        <div className="form-info">
                            Total: {totalJours} / 7 jours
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
                            disabled={!formData.nom.trim() || !isValidTotal}
                        >
                            {isEditing ? t.common.save : t.common.create}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};