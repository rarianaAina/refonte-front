import { useState, useEffect } from 'react';
import { Button } from '../../parametres/common/Button';
import { useTranslation } from '../../../hooks/useTranslation';
import type { Population, CreatePopulationData } from '../../../types/structure/population/populationTypes';
import { useModalData } from '../../../hooks/organisation/useModal';
import '../../../styles/modal.css';

interface CreatePopulationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: CreatePopulationData) => void;
    loading?: boolean;
    population?: Population | null;
}

export const CreatePopulationModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    population = null
}: CreatePopulationModalProps) => {
    const { t } = useTranslation();

    // Utilisation du hook unifié pour les données
    const {
        typesSemaine,
        plagesHoraire,
        journeesCalendrier,
        groupesEvenement,
        loadingTypes,
        loadingPlages,
        loadingJournees,
        loadingGroupes
    } = useModalData();

    const [formData, setFormData] = useState({
        idPopulation: 0,
        code: '',
        intitule: '',
        regle: '',
        plageHoraire: '',
        journee: '',
        groupeEvenement: '',
        droitHS: false
    });

    // Initialiser le formulaire avec les données de la population si en mode édition
    useEffect(() => {
        if (population) {
            setFormData({
                idPopulation: population.idPopulation || 0,
                code: population.code || '',
                intitule: population.intitule || '',
                regle: population.idRegle ? population.idRegle.toString() : '',
                plageHoraire: population.idPlageHoraire ? population.idPlageHoraire.toString() : '',
                journee: population.idJournee ? population.idJournee.toString() : '',
                groupeEvenement: population.idGroupAbs ? population.idGroupAbs.toString() : '',
                droitHS: population.droitHS === 'OUI'
            });
        } else {
            // Réinitialiser le formulaire pour une nouvelle création
            setFormData({
                idPopulation: 0,
                code: '',
                intitule: '',
                regle: '',
                plageHoraire: '',
                journee: '',
                groupeEvenement: '',
                droitHS: false
            });
        }
    }, [population, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.code.trim() && formData.intitule.trim()) {
            const populationData: CreatePopulationData = {
                idPopulation: formData.idPopulation,
                code: formData.code,
                intitule: formData.intitule,
                idPlageHoraire: parseInt(formData.plageHoraire),
                idJournee: parseInt(formData.journee),
                droitHS: formData.droitHS ? 'OUI' : 'NON',
                idRegle: parseInt(formData.regle),
                idGroupAbs: parseInt(formData.groupeEvenement)
            };
            onSubmit(populationData);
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

    if (!isOpen) return null;

    const isEditMode = !!population;
    const isLoading = loading || loadingTypes || loadingPlages || loadingJournees || loadingGroupes;

    return (
        <div className="modal-overlay">
            <div className="modal medium-modal">
                <div className="modal-header">
                    <h2>{isEditMode ? 'Modifier la population' : 'Nouvelle population'}</h2>
                    <button className="modal-close" onClick={handleClose}>×</button>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-scrollable">
                        {/* Ligne 1: Code et Intitulé */}
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="code" className="required">Code *</label>
                                <input
                                    id="code"
                                    type="text"
                                    value={formData.code}
                                    onChange={(e) => handleChange('code', e.target.value)}
                                    placeholder="Code"
                                    required
                                    disabled={isLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="intitule" className="required">Intitulé *</label>
                                <input
                                    id="intitule"
                                    type="text"
                                    value={formData.intitule}
                                    onChange={(e) => handleChange('intitule', e.target.value)}
                                    placeholder="Intitulé"
                                    required
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        {/* Ligne 2: Règle (Type de semaine) */}
                        <div className="form-row">
                            <div className="form-group full-width">
                                <label htmlFor="regle" className="required">Règle *</label>
                                <select
                                    id="regle"
                                    value={formData.regle}
                                    onChange={(e) => handleChange('regle', e.target.value)}
                                    required
                                    disabled={loadingTypes || isLoading}
                                >
                                    <option value="">Sélectionner une règle...</option>
                                    {typesSemaine.map((type) => (
                                        <option key={type.idRegle} value={type.idRegle}>
                                            {type.nom}
                                        </option>
                                    ))}
                                </select>
                                {loadingTypes && <div className="loading-text">Chargement des règles...</div>}
                            </div>
                        </div>

                        {/* Ligne 3: Plage horaire */}
                        <div className="form-row">
                            <div className="form-group full-width">
                                <label htmlFor="plageHoraire" className="required">Plage horaire *</label>
                                <select
                                    id="plageHoraire"
                                    value={formData.plageHoraire}
                                    onChange={(e) => handleChange('plageHoraire', e.target.value)}
                                    required
                                    disabled={loadingPlages || isLoading}
                                >
                                    <option value="">Sélectionner une plage horaire...</option>
                                    {plagesHoraire.map((plage) => (
                                        <option key={plage.idPlageHoraire} value={plage.idPlageHoraire}>
                                            {plage.code}
                                        </option>
                                    ))}
                                </select>
                                {loadingPlages && <div className="loading-text">Chargement des plages horaires...</div>}
                            </div>
                        </div>

                        {/* Ligne 4: Journée calendrier */}
                        <div className="form-row">
                            <div className="form-group full-width">
                                <label htmlFor="journee" className="required">Journée *</label>
                                <select
                                    id="journee"
                                    value={formData.journee}
                                    onChange={(e) => handleChange('journee', e.target.value)}
                                    required
                                    disabled={loadingJournees || isLoading}
                                >
                                    <option value="">Sélectionner une journée...</option>
                                    {journeesCalendrier.map((journee) => (
                                        <option key={journee.idJournee} value={journee.idJournee}>
                                            {journee.code}
                                        </option>
                                    ))}
                                </select>
                                {loadingJournees && <div className="loading-text">Chargement des journées...</div>}
                            </div>
                        </div>

                        {/* Ligne 5: Groupe d'événement */}
                        <div className="form-row">
                            <div className="form-group full-width">
                                <label htmlFor="groupeEvenement" className="required">Groupe d'événement *</label>
                                <select
                                    id="groupeEvenement"
                                    value={formData.groupeEvenement}
                                    onChange={(e) => handleChange('groupeEvenement', e.target.value)}
                                    required
                                    disabled={loadingGroupes || isLoading}
                                >
                                    <option value="">Sélectionner un groupe d'événement...</option>
                                    {groupesEvenement.map((groupe) => (
                                        <option key={groupe.idGroupAbs} value={groupe.idGroupAbs}>
                                            {groupe.nom}
                                        </option>
                                    ))}
                                </select>
                                {loadingGroupes && <div className="loading-text">Chargement des groupes...</div>}
                            </div>
                        </div>

                        {/* Ligne 6: Checkbox Droit HS */}
                        <div className="form-row">
                            <div className="form-group checkbox-group full-width">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={formData.droitHS}
                                        onChange={(e) => handleChange('droitHS', e.target.checked)}
                                        disabled={isLoading}
                                    />
                                    <span className="checkmark"></span>
                                    Droit HS
                                </label>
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
                            disabled={
                                !formData.code.trim() ||
                                !formData.intitule.trim() ||
                                !formData.regle ||
                                !formData.plageHoraire ||
                                !formData.journee ||
                                !formData.groupeEvenement ||
                                isLoading
                            }
                        >
                            {isEditMode ? t.common.save : t.common.create}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};