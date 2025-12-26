import React, { useState } from 'react';
import type { CreateOrganisationData } from '../../../types/organisation/organisationTypes';
import { Button } from '../common/Button';

interface OrganisationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreateOrganisation: (data: CreateOrganisationData) => Promise<boolean>;
}

export const OrganisationModal: React.FC<OrganisationModalProps> = ({
    isOpen,
    onClose,
    onCreateOrganisation,
}) => {
    const [formData, setFormData] = useState<CreateOrganisationData>({
        idOrganisation: 0,
        designation: '',
        intitule: '',
    });
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.designation.trim()) {
            setError('La désignation est obligatoire');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const success = await onCreateOrganisation(formData);
            if (success) {
                handleClose();
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        setFormData({ idOrganisation: 0, designation: '', intitule: '' });
        setError(null);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h2>Nouvelle Organisation</h2>
                    <button onClick={handleClose} className="modal-close">
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="modal-body">
                    {error && (
                        <div className="error-message mb-4">
                            {error}
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="designation" className="form-label">
                            Désignation *
                        </label>
                        <input
                            id="designation"
                            type="text"
                            value={formData.designation}
                            onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                            className="form-input"
                            placeholder="Entrez la désignation de l'organisation"
                            disabled={loading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="intitule" className="form-label">
                            Intitulé *
                        </label>
                        <input
                            id="intitule"
                            type="text"
                            value={formData.intitule}
                            onChange={(e) => setFormData({ ...formData, intitule: e.target.value })}
                            className="form-input"
                            placeholder="Entrez l'intitulé de l'organisation"
                            disabled={loading}
                        />
                    </div>

                    <div className="modal-footer">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleClose}
                            disabled={loading}
                        >
                            Annuler
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            disabled={loading}
                        >
                            {loading ? 'Création...' : 'Créer'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};