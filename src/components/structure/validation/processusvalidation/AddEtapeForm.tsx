import { useState } from 'react';
import { Button } from '../../../parametres/common/Button';
import type { EtapeValidation } from '../../../../types/structure/validation/etapevalidation/etapeValidationTypes';
import '../../../../styles/CreateProcessusModal.css';


interface AddEtapeFormProps {
    etapes: EtapeValidation[];
    onCancel: () => void;
    onSubmit: (data: { idEtape: number; ordre: number; initFinal: number }) => void;
    loading: boolean;
}


export const AddEtapeForm = ({
    etapes,
    onCancel,
    onSubmit,
    loading
}: AddEtapeFormProps) => {
    const [selectedEtape, setSelectedEtape] = useState<number>(0);
    const [initFinal, setInitFinal] = useState<number>(0);
    const [errors, setErrors] = useState<{ etape?: string; type?: string }>({});

    const validateForm = () => {
        const newErrors: { etape?: string; type?: string } = {};

        if (selectedEtape === 0) {
            newErrors.etape = 'Veuillez sélectionner une étape';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleAddClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        console.log('AddEtapeForm: handleAddClick appelé');

        if (validateForm()) {
            console.log('Validation OK, soumission des données:', {
                idEtape: selectedEtape,
                initFinal: initFinal
            });

            onSubmit({
                idEtape: selectedEtape,
                ordre: 0,
                initFinal: initFinal
            });

            // Réinitialiser le formulaire
            setSelectedEtape(0);
            setInitFinal(0);
            setErrors({});
        }
    };

    const handleCancelClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onCancel();
    };

    const handleEtapeChange = (value: string) => {
        const id = parseInt(value);
        setSelectedEtape(id);
        if (id > 0 && errors.etape) {
            setErrors(prev => ({ ...prev, etape: undefined }));
        }
    };

    const handleTypeChange = (value: number) => {
        setInitFinal(value);
        if (errors.type) {
            setErrors(prev => ({ ...prev, type: undefined }));
        }
    };

    return (
        <div className="processus-add-etape-form">
            <div className="processus-add-etape-header">
                <h4 className="processus-add-etape-title">Ajouter une étape</h4>
                <button
                    type="button"
                    className="processus-add-etape-close"
                    onClick={handleCancelClick}
                    aria-label="Fermer"
                >
                    ×
                </button>
            </div>

            {/* REMPLACER <form> par <div> */}
            <div className="processus-add-etape-form-content">
                <div className="processus-form-group">
                    <label htmlFor="add-etape-select" className="processus-required-label">
                        Étape *
                    </label>
                    <select
                        id="add-etape-select"
                        className={`processus-form-select ${errors.etape ? 'processus-input-error' : ''}`}
                        value={selectedEtape}
                        onChange={(e) => handleEtapeChange(e.target.value)}
                        disabled={loading}
                    >
                        <option value={0}>Sélectionner une étape</option>
                        {etapes.map((etape) => (
                            <option key={etape.idEtape} value={etape.idEtape}>
                                {etape.nomEtape}
                            </option>
                        ))}
                    </select>
                    {errors.etape && (
                        <div className="processus-error-message">{errors.etape}</div>
                    )}
                </div>

                <div className="processus-form-group">
                    <label className="processus-required-label">Type d'étape *</label>
                    <div className="processus-radio-group">
                        <label className="processus-radio-label">
                            <input
                                type="radio"
                                className="processus-radio-input"
                                name="typeEtape"
                                value="0"
                                checked={initFinal === 0}
                                onChange={() => handleTypeChange(0)}
                            />
                            <span className="processus-radio-text">Étape initiale</span>
                        </label>
                        <label className="processus-radio-label">
                            <input
                                type="radio"
                                className="processus-radio-input"
                                name="typeEtape"
                                value="1"
                                checked={initFinal === 1}
                                onChange={() => handleTypeChange(1)}
                            />
                            <span className="processus-radio-text">Étape finale</span>
                        </label>
                    </div>
                </div>

                <div className="processus-add-etape-actions">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleCancelClick}
                    >
                        Annuler
                    </Button>
                    <Button
                        type="button" // IMPORTANT: type="button"
                        variant="primary"
                        size="sm"
                        onClick={handleAddClick} // Appeler handleAddClick au lieu de soumettre un formulaire
                        disabled={selectedEtape === 0 || loading}
                    >
                        Ajouter l'étape
                    </Button>
                </div>
            </div>
        </div>
    );
};