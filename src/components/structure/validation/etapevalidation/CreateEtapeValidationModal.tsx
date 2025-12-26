import { useState, useEffect } from 'react';
import { Button } from '../../../parametres/common/Button';
import { useTranslation } from '../../../../hooks/useTranslation';
import type { EtapeValidation, CreateEtapeValidationData } from '../../../../types/structure/validation/etapevalidation/etapeValidationTypes';
import { useSalaries } from '../../../../hooks/structure/salarie/useSalarie';
import '../../../../styles/modal.css';


interface CreateEtapeValidationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: CreateEtapeValidationData) => void;
    loading?: boolean;
    etape?: EtapeValidation | null;
}

export const CreateEtapeValidationModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    etape = null
}: CreateEtapeValidationModalProps) => {
    const { t } = useTranslation();
    const { salaries, loading: salariesLoading } = useSalaries();

    const [formData, setFormData] = useState<CreateEtapeValidationData>({
        idEtape: 0,
        nomEtape: '',
        idSalarieValideur: 0
    });

    // Initialiser le formulaire avec les données de l'étape si en mode édition
    useEffect(() => {
        if (etape) {
            setFormData({
                idEtape: etape.idEtape || 0,
                nomEtape: etape.nomEtape || '',
                idSalarieValideur: etape.idSalarieValideur || 0
            });
        } else {
            // Réinitialiser le formulaire pour une nouvelle création
            setFormData({
                idEtape: 0,
                nomEtape: '',
                idSalarieValideur: 0
            });
        }
    }, [etape, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.nomEtape.trim() && formData.idSalarieValideur > 0) {
            onSubmit(formData);
        }
    };

    const handleClose = () => {
        onClose();
    };

    const handleChange = (field: keyof CreateEtapeValidationData, value: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    if (!isOpen) return null;

    const isEditMode = !!etape;
    const isLoading = loading || salariesLoading;

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h2>{isEditMode ? 'Modifier l\'étape de validation' : 'Nouvelle étape de validation'}</h2>
                    <button className="modal-close" onClick={handleClose}>×</button>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-scrollable">
                        {/* Nom de l'étape */}
                        <div className="form-group">
                            <label htmlFor="nomEtape" className="required">Nom de l'étape *</label>
                            <input
                                id="nomEtape"
                                type="text"
                                value={formData.nomEtape}
                                onChange={(e) => handleChange('nomEtape', e.target.value)}
                                placeholder="Nom de l'étape de validation"
                                required
                                disabled={isLoading}
                            />
                        </div>

                        {/* Valideur */}
                        <div className="form-group">
                            <label htmlFor="idSalarieValideur" className="required">Valideur *</label>
                            <select
                                id="idSalarieValideur"
                                value={formData.idSalarieValideur}
                                onChange={(e) => handleChange('idSalarieValideur', parseInt(e.target.value))}
                                required
                                disabled={isLoading}
                            >
                                <option value={0}>Sélectionner un valideur</option>
                                {salaries.map((salarie) => (
                                    <option key={salarie.idSalarie} value={salarie.idSalarie}>
                                        {salarie.matriculeSalarie} - {salarie.nom} {salarie.prenom}
                                    </option>
                                ))}
                            </select>
                            {salariesLoading && <div className="loading-text">Chargement des salariés...</div>}
                            {!salariesLoading && salaries.length === 0 && (
                                <div className="warning-text">Aucun salarié disponible</div>
                            )}
                        </div>
                    </div>

                    <div className="modal-actions">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleClose}
                            disabled={isLoading}
                        >
                            {t.common.cancel}
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            loading={isLoading}
                            disabled={!formData.nomEtape.trim() || formData.idSalarieValideur === 0 || isLoading}
                        >
                            {isEditMode ? t.common.save : t.common.create}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};