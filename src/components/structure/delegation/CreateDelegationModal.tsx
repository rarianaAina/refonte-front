import { useState, useEffect } from 'react';
import type { Delegation, Salarie } from '../../../types/structure/delegation/delegationTypes';

interface CreateDelegationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => Promise<void>;
    loading: boolean;
    delegation?: Delegation | null;
    salaries: Salarie[];
}

export const CreateDelegationModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading,
    delegation,
    salaries
}: CreateDelegationModalProps) => {
    const [formData, setFormData] = useState({
        idSalarieDelegue: 0,
        mailDelegue: '',
        periodeDebut: '',
        periodeFin: '',
        idSalarieCedant: 0,
        idEtape: 1, // Valeur par défaut
        nomDelegue: '',
        nomCedant: '',
        nomEtape: ''
    });

    // Pré-remplir le formulaire avec les données existantes
    useEffect(() => {
        if (delegation) {
            // Conversion des dates pour datetime-local
            const formatForInput = (dateString: string) => {
                if (!dateString) return '';
                try {
                    const date = new Date(dateString);
                    return date.toISOString().slice(0, 16);
                } catch {
                    return dateString;
                }
            };

            setFormData({
                idSalarieDelegue: delegation.idSalarieDelegue,
                mailDelegue: delegation.mailDelegue,
                periodeDebut: formatForInput(delegation.periodeDebut),
                periodeFin: formatForInput(delegation.periodeFin),
                idSalarieCedant: delegation.idSalarieCedant,
                idEtape: delegation.idEtape,
                nomDelegue: delegation.nomDelegue || '',
                nomCedant: delegation.nomCedant || '',
                nomEtape: delegation.nomEtape || ''
            });
        } else {
            // Réinitialiser le formulaire
            setFormData({
                idSalarieDelegue: 0,
                mailDelegue: '',
                periodeDebut: '',
                periodeFin: '',
                idSalarieCedant: 0,
                idEtape: 1,
                nomDelegue: '',
                nomCedant: '',
                nomEtape: ''
            });
        }
    }, [delegation]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name.includes('id') && value !== '' ? Number(value) : value
        }));
    };

    const handleSalarieDelegueChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const salarieId = Number(e.target.value);
        const selectedSalarie = salaries.find(s => s.idSalarie === salarieId);

        setFormData(prev => ({
            ...prev,
            idSalarieDelegue: salarieId,
            mailDelegue: selectedSalarie?.email || '',
            nomDelegue: selectedSalarie ? `${selectedSalarie.nom} ${selectedSalarie.prenom}` : ''
        }));
    };

    const handleSalarieCedantChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const salarieId = Number(e.target.value);
        const selectedSalarie = salaries.find(s => s.idSalarie === salarieId);

        setFormData(prev => ({
            ...prev,
            idSalarieCedant: salarieId,
            nomCedant: selectedSalarie ? `${selectedSalarie.nom} ${selectedSalarie.prenom}` : ''
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        if (formData.idSalarieDelegue === 0 || formData.idSalarieCedant === 0) {
            alert('Veuillez sélectionner un délégué et un cédant');
            return;
        }

        if (!formData.periodeDebut || !formData.periodeFin) {
            alert('Veuillez saisir les dates de début et de fin');
            return;
        }

        // Convertir les dates en format ISO
        const submissionData = {
            ...formData,
            periodeDebut: new Date(formData.periodeDebut).toISOString(),
            periodeFin: new Date(formData.periodeFin).toISOString(),
            // Les champs nomDelegue, nomCedant, nomEtape peuvent être vides (seront null côté API)
        };

        await onSubmit(submissionData);
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h3>{delegation ? 'Modifier la délégation' : 'Créer une nouvelle délégation'}</h3>
                    <button onClick={onClose} className="modal-close">&times;</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div className="form-grid">
                            {/* Salarié Délégué */}
                            <div className="form-group">
                                <label>Salarié Délégué *</label>
                                <select
                                    name="idSalarieDelegue"
                                    value={formData.idSalarieDelegue}
                                    onChange={handleSalarieDelegueChange}
                                    required
                                    disabled={loading}
                                >
                                    <option value={0}>Sélectionner un délégué</option>
                                    {salaries.map(salarie => (
                                        <option key={salarie.idSalarie} value={salarie.idSalarie}>
                                            {salarie.matricule} - {salarie.nom} {salarie.prenom}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Email du Délégué */}
                            <div className="form-group">
                                <label>Email du Délégué *</label>
                                <input
                                    type="email"
                                    name="mailDelegue"
                                    value={formData.mailDelegue}
                                    onChange={handleChange}
                                    required
                                    disabled={loading}
                                />
                            </div>

                            {/* Salarié Cédant */}
                            <div className="form-group">
                                <label>Salarié Cédant *</label>
                                <select
                                    name="idSalarieCedant"
                                    value={formData.idSalarieCedant}
                                    onChange={handleSalarieCedantChange}
                                    required
                                    disabled={loading}
                                >
                                    <option value={0}>Sélectionner un cédant</option>
                                    {salaries.map(salarie => (
                                        <option key={salarie.idSalarie} value={salarie.idSalarie}>
                                            {salarie.matricule} - {salarie.nom} {salarie.prenom}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Nom du Délégué (optionnel) */}
                            <div className="form-group">
                                <label>Nom du Délégué (optionnel)</label>
                                <input
                                    type="text"
                                    name="nomDelegue"
                                    value={formData.nomDelegue}
                                    onChange={handleChange}
                                    disabled={loading}
                                    placeholder="Sera automatiquement rempli"
                                />
                            </div>

                            {/* Nom du Cédant (optionnel) */}
                            <div className="form-group">
                                <label>Nom du Cédant (optionnel)</label>
                                <input
                                    type="text"
                                    name="nomCedant"
                                    value={formData.nomCedant}
                                    onChange={handleChange}
                                    disabled={loading}
                                    placeholder="Sera automatiquement rempli"
                                />
                            </div>

                            {/* Nom de l'Étape (optionnel) */}
                            <div className="form-group">
                                <label>Nom de l'Étape (optionnel)</label>
                                <input
                                    type="text"
                                    name="nomEtape"
                                    value={formData.nomEtape}
                                    onChange={handleChange}
                                    disabled={loading}
                                    placeholder="Ex: Validation niveau 1"
                                />
                            </div>

                            {/* Date et heure de début */}
                            <div className="form-group">
                                <label>Date et heure de début *</label>
                                <input
                                    type="datetime-local"
                                    name="periodeDebut"
                                    value={formData.periodeDebut}
                                    onChange={handleChange}
                                    required
                                    disabled={loading}
                                />
                            </div>

                            {/* Date et heure de fin */}
                            <div className="form-group">
                                <label>Date et heure de fin *</label>
                                <input
                                    type="datetime-local"
                                    name="periodeFin"
                                    value={formData.periodeFin}
                                    onChange={handleChange}
                                    required
                                    disabled={loading}
                                />
                            </div>

                            {/* ID Étape */}
                            <div className="form-group">
                                <label>ID Étape *</label>
                                <input
                                    type="number"
                                    name="idEtape"
                                    value={formData.idEtape}
                                    onChange={handleChange}
                                    required
                                    disabled={loading}
                                    min="1"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button
                            type="button"
                            onClick={onClose}
                            className="btn btn-outline"
                            disabled={loading}
                        >
                            Annuler
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}
                        >
                            {loading ? 'En cours...' : (delegation ? 'Modifier' : 'Créer')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};