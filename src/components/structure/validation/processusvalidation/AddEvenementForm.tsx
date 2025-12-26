import { useState } from 'react';
import { Button } from '../../../parametres/common/Button';
import type { NatureCongeConfig } from '../../../../types/natureconge/natureCongeTypes';
import '../../../../styles/CreateProcessusModal.css';

interface AddEvenementFormProps {
    natureConges: NatureCongeConfig[];
    onCancel: () => void;
    onSubmit: (data: { idNatureConge: number }) => void;
    loading: boolean;
}

export const AddEvenementForm = ({
    natureConges,
    onCancel,
    onSubmit,
    loading
}: AddEvenementFormProps) => {
    const [selectedNatureConge, setSelectedNatureConge] = useState<number>(0);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault(); // Empêche le rechargement
        if (selectedNatureConge > 0) {
            onSubmit({
                idNatureConge: selectedNatureConge
            });
        }
    };

    // Empêche la propagation de l'événement submit
    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        e.stopPropagation();
        handleSubmit(e);
    };

    return (
        <div className="processus-add-evenement-form">
            <div className="processus-add-evenement-header">
                <h4 className="processus-add-evenement-title">Ajouter un événement déclencheur</h4>
                <button
                    type="button"
                    className="processus-add-evenement-close"
                    onClick={onCancel}
                >
                    ×
                </button>
            </div>

            {/* Utilisez un div au lieu d'un form */}
            <div className="processus-add-evenement-form-content">
                <div className="processus-form-group">
                    <label htmlFor="natureConge" className="processus-required-label">
                        Nature de congé *
                    </label>
                    <select
                        id="natureConge"
                        className="processus-form-select"
                        value={selectedNatureConge}
                        onChange={(e) => setSelectedNatureConge(parseInt(e.target.value))}
                        required
                        disabled={loading}
                    >
                        <option value={0}>Sélectionner une nature de congé</option>
                        {natureConges.map((nature) => (
                            <option key={nature.idNature} value={nature.idNature}>
                                {nature.intitule}
                            </option>
                        ))}
                    </select>
                    <p className="processus-help-text">
                        Cet événement déclenchera le processus de validation
                    </p>
                </div>

                <div className="processus-add-evenement-actions">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Annuler
                    </Button>
                    <Button
                        type="button" // Changez de "submit" à "button"
                        variant="primary"
                        size="sm"
                        onClick={handleSubmit} // Appel direct de handleSubmit
                        disabled={selectedNatureConge === 0 || loading}
                    >
                        Ajouter
                    </Button>
                </div>
            </div>
        </div>
    );
};