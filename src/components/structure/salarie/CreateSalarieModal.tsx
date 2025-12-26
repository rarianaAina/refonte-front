import { useState, useEffect } from 'react';
import { Button } from '../../parametres/common/Button';
import { useTranslation } from '../../../hooks/useTranslation';
import type { Salarie, CreateSalarieData } from '../../../types/structure/salarie/salarieTypes';
import '../../../styles/modal.css';
import { useReferentiel } from '../../../hooks/structure/referentiel/useReferentiel';

interface CreateSalarieModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: CreateSalarieData) => void;
    loading?: boolean;
    salarie?: Salarie | null;
}

export const CreateSalarieModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    salarie = null
}: CreateSalarieModalProps) => {
    const { t } = useTranslation();
    const { populations, modelActivites, pays, loading: referentielLoading, error: referentielError } = useReferentiel();

    const [formData, setFormData] = useState<CreateSalarieData>({
        idSalarie: 0,
        matriculeSalarie: '',
        civilite: 0,
        nom: '',
        nomJeuneFille: '',
        prenom: '',
        prenom2: '',
        rue: '',
        commune: '',
        codePostal: '',
        codePays: '',
        telephone: '',
        dateNaissance: '',
        idPopulation: 0,
        idModelActivite: 0,
        cnaps: '',
        cin: ''
    });

    // DEBUG: Log des données
    useEffect(() => {
        console.log('=== DEBUG MODAL ===');
        console.log('Pays disponibles:', pays);
        console.log('Loading référentiel:', referentielLoading);
        console.log('Erreur référentiel:', referentielError);
        console.log('FormData codePays:', formData.codePays);
        console.log('===================');
    }, [pays, referentielLoading, referentielError, formData.codePays]);

    // Initialiser le formulaire avec les données du salarié si en mode édition
    useEffect(() => {
        if (salarie) {
            setFormData({
                idSalarie: salarie.idSalarie || 0,
                matriculeSalarie: salarie.matriculeSalarie || '',
                civilite: salarie.civilite || 0,
                nom: salarie.nom || '',
                nomJeuneFille: salarie.nomJeuneFille || '',
                prenom: salarie.prenom || '',
                prenom2: salarie.prenom2 || '',
                rue: salarie.rue || '',
                commune: salarie.commune || '',
                codePostal: salarie.codePostal || '',
                codePays: salarie.codePays || '',
                telephone: salarie.telephone || '',
                dateNaissance: salarie.dateNaissance ? salarie.dateNaissance.split('T')[0] : '',
                idPopulation: salarie.idPopulation || 0,
                idModelActivite: salarie.idModelActivite || 0,
                cnaps: salarie.cnaps || '',
                cin: salarie.cin || ''
            });
        } else {
            // Réinitialiser le formulaire pour une nouvelle création
            setFormData({
                idSalarie: 0,
                matriculeSalarie: '',
                civilite: 0,
                nom: '',
                nomJeuneFille: '',
                prenom: '',
                prenom2: '',
                rue: '',
                commune: '',
                codePostal: '',
                codePays: '',
                telephone: '',
                dateNaissance: '',
                idPopulation: 0,
                idModelActivite: 0,
                cnaps: '',
                cin: ''
            });
        }
    }, [salarie, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.matriculeSalarie.trim() && formData.nom.trim() && formData.prenom.trim()) {
            // Formater la date correctement pour l'API
            const submitData = {
                ...formData,
                dateNaissance: formData.dateNaissance ? `${formData.dateNaissance}T00:00:00` : '',
            };
            onSubmit(submitData);
        }
    };

    const handleClose = () => {
        onClose();
    };

    const handleChange = (field: keyof CreateSalarieData, value: any) => {
        console.log(`Changement ${field}:`, value);
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    if (!isOpen) return null;

    const isEditMode = !!salarie;
    const isLoading = loading || referentielLoading;

    return (
        <div className="modal-overlay">
            <div className="modal large-modal">
                <div className="modal-header">
                    <h2>{isEditMode ? 'Modifier le salarié' : 'Nouveau salarié'}</h2>
                    <button className="modal-close" onClick={handleClose}>×</button>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-scrollable">
                        {/* Matricule et Civilité */}
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="matriculeSalarie" className="required">Matricule *</label>
                                <input
                                    id="matriculeSalarie"
                                    type="text"
                                    value={formData.matriculeSalarie}
                                    onChange={(e) => handleChange('matriculeSalarie', e.target.value)}
                                    placeholder="Matricule du salarié"
                                    required
                                    disabled={isLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="civilite">Civilité</label>
                                <select
                                    id="civilite"
                                    value={formData.civilite}
                                    onChange={(e) => handleChange('civilite', parseInt(e.target.value))}
                                    disabled={isLoading}
                                >
                                    <option value={0}>Sélectionner une civilité</option>
                                    <option value={1}>M.</option>
                                    <option value={2}>Mme</option>
                                    <option value={3}>Mlle</option>
                                </select>
                            </div>
                        </div>

                        {/* Nom et Prénom */}
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="nom" className="required">Nom *</label>
                                <input
                                    id="nom"
                                    type="text"
                                    value={formData.nom}
                                    onChange={(e) => handleChange('nom', e.target.value)}
                                    placeholder="Nom de famille"
                                    required
                                    disabled={isLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="prenom" className="required">Prénom *</label>
                                <input
                                    id="prenom"
                                    type="text"
                                    value={formData.prenom}
                                    onChange={(e) => handleChange('prenom', e.target.value)}
                                    placeholder="Prénom"
                                    required
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        {/* Nom jeune fille et Deuxième prénom */}
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="nomJeuneFille">Nom de jeune fille</label>
                                <input
                                    id="nomJeuneFille"
                                    type="text"
                                    value={formData.nomJeuneFille}
                                    onChange={(e) => handleChange('nomJeuneFille', e.target.value)}
                                    placeholder="Nom de jeune fille"
                                    disabled={isLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="prenom2">Deuxième prénom</label>
                                <input
                                    id="prenom2"
                                    type="text"
                                    value={formData.prenom2}
                                    onChange={(e) => handleChange('prenom2', e.target.value)}
                                    placeholder="Deuxième prénom"
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        {/* CIN et CNAPS */}
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="cin">CIN</label>
                                <input
                                    id="cin"
                                    type="text"
                                    value={formData.cin}
                                    onChange={(e) => handleChange('cin', e.target.value)}
                                    placeholder="Numéro CIN"
                                    disabled={isLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="cnaps">CNAPS</label>
                                <input
                                    id="cnaps"
                                    type="text"
                                    value={formData.cnaps}
                                    onChange={(e) => handleChange('cnaps', e.target.value)}
                                    placeholder="Numéro CNAPS"
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        {/* Téléphone et Date de naissance */}
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="telephone">Téléphone</label>
                                <input
                                    id="telephone"
                                    type="tel"
                                    value={formData.telephone}
                                    onChange={(e) => handleChange('telephone', e.target.value)}
                                    placeholder="Numéro de téléphone"
                                    disabled={isLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="dateNaissance">Date de naissance</label>
                                <input
                                    id="dateNaissance"
                                    type="date"
                                    value={formData.dateNaissance}
                                    onChange={(e) => handleChange('dateNaissance', e.target.value)}
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        {/* Adresse - Rue */}
                        <div className="form-group">
                            <label htmlFor="rue">Rue</label>
                            <input
                                id="rue"
                                type="text"
                                value={formData.rue}
                                onChange={(e) => handleChange('rue', e.target.value)}
                                placeholder="Adresse"
                                disabled={isLoading}
                            />
                        </div>

                        {/* Commune, Code postal et Pays */}
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="commune">Commune</label>
                                <input
                                    id="commune"
                                    type="text"
                                    value={formData.commune}
                                    onChange={(e) => handleChange('commune', e.target.value)}
                                    placeholder="Commune"
                                    disabled={isLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="codePostal">Code postal</label>
                                <input
                                    id="codePostal"
                                    type="text"
                                    value={formData.codePostal}
                                    onChange={(e) => handleChange('codePostal', e.target.value)}
                                    placeholder="Code postal"
                                    disabled={isLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="codePays">Pays</label>
                                <select
                                    id="codePays"
                                    value={formData.codePays}
                                    onChange={(e) => handleChange('codePays', e.target.value)}
                                    disabled={isLoading}
                                >
                                    <option value="">Sélectionner un pays</option>
                                    {pays.map((paysItem) => (
                                        <option key={paysItem.idPays} value={paysItem.code}>
                                            {paysItem.intitule}
                                        </option>
                                    ))}
                                </select>
                                {/* Afficher un message si loading ou erreur */}
                                {referentielLoading && <div className="loading-text">Chargement des pays...</div>}
                                {referentielError && <div className="error-text">Erreur: {referentielError}</div>}
                                {!referentielLoading && pays.length === 0 && !referentielError && (
                                    <div className="warning-text">Aucun pays disponible</div>
                                )}
                            </div>
                        </div>

                        {/* Population et Modèle d'activité */}
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="idPopulation">Population</label>
                                <select
                                    id="idPopulation"
                                    value={formData.idPopulation}
                                    onChange={(e) => handleChange('idPopulation', parseInt(e.target.value))}
                                    disabled={isLoading}
                                >
                                    <option value={0}>Sélectionner une population</option>
                                    {populations.map((population) => (
                                        <option key={population.idPopulation} value={population.idPopulation}>
                                            {population.intitule}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="idModelActivite">Modèle d'activité</label>
                                <select
                                    id="idModelActivite"
                                    value={formData.idModelActivite}
                                    onChange={(e) => handleChange('idModelActivite', parseInt(e.target.value))}
                                    disabled={isLoading}
                                >
                                    <option value={0}>Sélectionner un modèle d'activité</option>
                                    {modelActivites.map((model) => (
                                        <option key={model.idModeleActivite} value={model.idModeleActivite}>
                                            {model.intitule}
                                        </option>
                                    ))}
                                </select>
                            </div>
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
                            disabled={!formData.matriculeSalarie.trim() || !formData.nom.trim() || !formData.prenom.trim() || isLoading}
                        >
                            {t.common.save}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};