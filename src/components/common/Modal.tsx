import { useState, useEffect } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { Button } from '../../components/parametres/common/Button';
import { useModalData } from '../../hooks/organisation/useModal';
import '../../styles/modal.css';

interface CreateOrganisationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
    designation: string;
    loading?: boolean;
    departement?: any; // Pour l'édition
    unite?: any; // Pour l'édition
    categorie?: any; // Pour l'édition
    service?: any; // Pour l'édition
}

export const CreateOrganisationModal = ({
    isOpen,
    onClose,
    onSubmit,
    designation,
    loading = false,
    departement,
    unite,
    categorie,
    service
}: CreateOrganisationModalProps) => {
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

    // Déterminer l'objet en cours d'édition
    const editingItem = departement || unite || categorie || service || null;
    const isEditing = Boolean(editingItem);

    const [formData, setFormData] = useState({
        code: '',
        intitule: '',
        regle: '', // Type de semaine
        plageHoraire: '',
        journee: '',
        groupeEvenement: '',
        droitHS: false
    });

    // Initialiser le formulaire avec les données de l'élément à éditer
    useEffect(() => {
        if (isOpen) {
            if (editingItem) {
                // Mode édition : pré-remplir avec les données existantes
                setFormData({
                    code: editingItem.code || '',
                    intitule: editingItem.intitule || '',
                    regle: editingItem.idRegle ? editingItem.idRegle.toString() : '',
                    plageHoraire: editingItem.idPlageHoraire ? editingItem.idPlageHoraire.toString() : '',
                    journee: editingItem.idJournee ? editingItem.idJournee.toString() : '',
                    groupeEvenement: editingItem.idGroupAbs ? editingItem.idGroupAbs.toString() : '',
                    droitHS: editingItem.droitHS === 'OUI'
                });
            } else {
                // Mode création : formulaire vide
                setFormData({
                    code: '',
                    intitule: '',
                    regle: '',
                    plageHoraire: '',
                    journee: '',
                    groupeEvenement: '',
                    droitHS: false
                });
            }
        }
    }, [isOpen, editingItem]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.code.trim() && formData.intitule.trim()) {
            onSubmit({
                ...formData,
                designation: designation
            });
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

    return (
        <div className="modal-overlay">
            <div className="modal medium-modal">
                <div className="modal-header">
                    <h2>
                        {isEditing ? 'Modifier' : 'Nouveau'} {designation.toLowerCase()}
                        {isEditing && <span className="edit-indicator"> - {formData.code}</span>}
                    </h2>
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
                                    disabled={loading}
                                    readOnly={isEditing} // Le code ne devrait pas être modifiable en édition
                                />
                                {isEditing && <small className="hint">Le code ne peut pas être modifié</small>}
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
                                    disabled={loading}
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
                                    disabled={loadingTypes || loading}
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
                                    disabled={loadingPlages || loading}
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
                                    disabled={loadingJournees || loading}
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
                                    disabled={loadingGroupes || loading}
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
                                        disabled={loading}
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
                            disabled={loading}
                        >
                            {t.common.cancel}
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            loading={loading}
                            disabled={
                                !formData.code.trim() ||
                                !formData.intitule.trim() ||
                                !formData.regle ||
                                !formData.plageHoraire ||
                                !formData.journee ||
                                !formData.groupeEvenement ||
                                loading
                            }
                        >
                            {isEditing ? t.common.save : t.common.create}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};