import React, { useState, useEffect } from 'react';
import type { Organisation, UpdateOrganisationData } from '../../../types/organisation/organisationTypes';
import { Button } from '../common/Button';

interface EditOrganisationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onUpdateOrganisation: (id: number, data: UpdateOrganisationData) => Promise<boolean>;
    organisation: Organisation | null;
}

export const EditOrganisationModal: React.FC<EditOrganisationModalProps> = ({
    isOpen,
    onClose,
    onUpdateOrganisation,
    organisation,
}) => {
    const [formData, setFormData] = useState<UpdateOrganisationData>({
        designation: '',
    });
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (organisation) {
            setFormData({
                designation: organisation.designation,
            });
        }
    }, [organisation]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.designation.trim()) {
            setError('La désignation est obligatoire');
            return;
        }

        if (!organisation) return;

        setLoading(true);
        setError(null);

        try {
            const success = await onUpdateOrganisation(organisation.idOrganisation, formData);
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
        setFormData({ designation: '' });
        setError(null);
        onClose();
    };

    if (!isOpen || !organisation) return null;

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h2>Modifier l'Organisation</h2>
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
                        <label htmlFor="edit-designation" className="form-label">
                            Désignation *
                        </label>
                        <input
                            id="edit-designation"
                            type="text"
                            value={formData.designation}
                            onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                            className="form-input"
                            placeholder="Entrez la désignation de l'organisation"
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
                            {loading ? 'Modification...' : 'Modifier'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};