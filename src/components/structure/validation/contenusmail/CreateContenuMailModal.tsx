import { useState, useEffect } from 'react';
import { Button } from '../../../parametres/common/Button';
import { useTranslation } from '../../../../hooks/useTranslation';
import '../../../../styles/modal.css';
import type { ContenuMail } from '../../../../types/structure/validation/contenumail/contenuMailTypes';
import { useEtapesValidation } from '../../../../hooks/structure/validation/etapevalidation/useEtapeValidation';
import type { EtapeValidation } from '../../../../types/structure/validation/etapevalidation/etapeValidationTypes';

interface CreateContenuMailModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
    loading?: boolean;
    contenu?: ContenuMail | null;
}

export const CreateContenuMailModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    contenu
}: CreateContenuMailModalProps) => {
    const { t } = useTranslation();

    // Utiliser le hook existant pour les étapes
    const { etapesValidation, loading: loadingEtapes, error: errorEtapes } = useEtapesValidation();

    const [formData, setFormData] = useState({
        idContenuMail: 0,
        entete: '',
        introduction: '',
        matricule: false,
        demandeur: false,
        poste: false,
        motif: false,
        nature: false,
        dateDebut: false,
        dateFin: false,
        nbJour: false,
        dateCreation: false,
        dateReprise: false,
        remerciement: '',
        idEtape: 0,
        tsEtape: 0,
        mailCCi: ''
    });

    // Déterminer si on est en mode édition
    const isEditing = Boolean(contenu);

    // Initialiser le formulaire avec les données existantes
    useEffect(() => {
        if (isOpen) {
            if (contenu) {
                // Mode édition : pré-remplir avec les données existantes
                setFormData({
                    idContenuMail: contenu.idContenuMail || 0,
                    entete: contenu.entete || '',
                    introduction: contenu.introduction || '',
                    matricule: contenu.matricule === 1,
                    demandeur: contenu.demandeur === 1,
                    poste: contenu.poste === 1,
                    motif: contenu.motif === 1,
                    nature: contenu.nature === 1,
                    dateDebut: contenu.dateDebut === 1,
                    dateFin: contenu.dateFin === 1,
                    nbJour: contenu.nbJour === 1,
                    dateCreation: contenu.dateCreation === 1,
                    dateReprise: contenu.dateReprise === 1,
                    remerciement: contenu.remerciement || '',
                    idEtape: contenu.idEtape || 0,
                    tsEtape: contenu.tsEtape || 0,
                    mailCCi: contenu.mailCCi || ''
                });
            } else {
                // Mode création : formulaire vide
                setFormData({
                    idContenuMail: 0,
                    entete: '',
                    introduction: '',
                    matricule: false,
                    demandeur: false,
                    poste: false,
                    motif: false,
                    nature: false,
                    dateDebut: false,
                    dateFin: false,
                    nbJour: false,
                    dateCreation: false,
                    dateReprise: false,
                    remerciement: '',
                    idEtape: 0,
                    tsEtape: 0,
                    mailCCi: ''
                });
            }
        }
    }, [isOpen, contenu]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.entete.trim() && formData.idEtape > 0) {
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

    const handleCheckboxChange = (field: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: !prev[field as keyof typeof prev]
        }));
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal xlarge-modal">
                <div className="modal-header">
                    <h2>
                        {isEditing ? t.contenuMail.editTitle : t.contenuMail.createTitle}
                        {isEditing && (
                            <span className="edit-indicator">
                                - {etapesValidation.find(e => e.idEtape === formData.idEtape)?.nomEtape || `Étape ${formData.idEtape}`}
                            </span>
                        )}
                    </h2>
                    <button className="modal-close" onClick={handleClose}>×</button>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-scrollable">
                        {/* Étape de validation */}
                        <div className="form-section">
                            <h3 className="form-section-title">
                                <span className="section-badge"></span>
                                {t.contenuMail.validationStep}
                            </h3>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="idEtape" className="required">
                                        {t.contenuMail.etape} *
                                    </label>
                                    <select
                                        id="idEtape"
                                        value={formData.idEtape}
                                        onChange={(e) => handleChange('idEtape', parseInt(e.target.value))}
                                        required
                                        disabled={loading || loadingEtapes || isEditing}
                                        className={isEditing ? 'bg-gray-100' : ''}
                                    >
                                        <option value={0}>
                                            {loadingEtapes ? t.contenuMail.loadingEtapes : t.contenuMail.selectEtape}
                                        </option>
                                        {etapesValidation.map(etape => (
                                            <option key={etape.idEtape} value={etape.idEtape}>
                                                {etape.nomEtape} ({etape.nomEtape})
                                            </option>
                                        ))}
                                    </select>
                                    {loadingEtapes && (
                                        <div className="loading-text">{t.contenuMail.loadingEtapes}</div>
                                    )}
                                    {errorEtapes && (
                                        <div className="form-error">{errorEtapes}</div>
                                    )}
                                    {isEditing && (
                                        <small className="text-gray-500 text-sm mt-1 block">
                                            {t.contenuMail.cannotChangeEtape}
                                        </small>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Reste du formulaire inchangé... */}
                        {/* Entête */}
                        <div className="form-section">
                            <h3 className="form-section-title">
                                <span className="section-badge"></span>
                                {t.contenuMail.headerSection}
                            </h3>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="entete" className="required">
                                        {t.contenuMail.entete} *
                                    </label>
                                    <input
                                        id="entete"
                                        type="text"
                                        value={formData.entete}
                                        onChange={(e) => handleChange('entete', e.target.value)}
                                        placeholder={t.contenuMail.headerPlaceholder}
                                        required
                                        disabled={loading}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Introduction */}
                        <div className="form-section">
                            <h3 className="form-section-title">
                                <span className="section-badge"></span>
                                {t.contenuMail.introductionSection}
                            </h3>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="introduction">
                                        {t.contenuMail.introduction}
                                    </label>
                                    <textarea
                                        id="introduction"
                                        value={formData.introduction}
                                        onChange={(e) => handleChange('introduction', e.target.value)}
                                        placeholder={t.contenuMail.introductionPlaceholder}
                                        rows={3}
                                        disabled={loading}
                                        className="resize-none"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Détails à inclure */}
                        <div className="form-section">
                            <h3 className="form-section-title">
                                <span className="section-badge"></span>
                                {t.contenuMail.detailsSection}
                            </h3>
                            <p className="text-gray-600 text-sm mb-4">
                                {t.contenuMail.selectDetails}
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {/* Colonne 1 */}
                                <div className="space-y-3">
                                    <label className="checkbox-card">
                                        <input
                                            type="checkbox"
                                            checked={formData.matricule}
                                            onChange={() => handleCheckboxChange('matricule')}
                                            disabled={loading}
                                        />
                                        <span className="checkmark"></span>
                                        <span className="checkbox-label">{t.contenuMail.matricule}</span>
                                    </label>

                                    <label className="checkbox-card">
                                        <input
                                            type="checkbox"
                                            checked={formData.dateDebut}
                                            onChange={() => handleCheckboxChange('dateDebut')}
                                            disabled={loading}
                                        />
                                        <span className="checkmark"></span>
                                        <span className="checkbox-label">{t.contenuMail.dateDebut}</span>
                                    </label>

                                    <label className="checkbox-card">
                                        <input
                                            type="checkbox"
                                            checked={formData.nbJour}
                                            onChange={() => handleCheckboxChange('nbJour')}
                                            disabled={loading}
                                        />
                                        <span className="checkmark"></span>
                                        <span className="checkbox-label">{t.contenuMail.nombreJour}</span>
                                    </label>

                                    <label className="checkbox-card">
                                        <input
                                            type="checkbox"
                                            checked={formData.nature}
                                            onChange={() => handleCheckboxChange('nature')}
                                            disabled={loading}
                                        />
                                        <span className="checkmark"></span>
                                        <span className="checkbox-label">{t.contenuMail.nature}</span>
                                    </label>
                                </div>

                                {/* Colonne 2 */}
                                <div className="space-y-3">
                                    <label className="checkbox-card">
                                        <input
                                            type="checkbox"
                                            checked={formData.demandeur}
                                            onChange={() => handleCheckboxChange('demandeur')}
                                            disabled={loading}
                                        />
                                        <span className="checkmark"></span>
                                        <span className="checkbox-label">{t.contenuMail.demandeur}</span>
                                    </label>

                                    <label className="checkbox-card">
                                        <input
                                            type="checkbox"
                                            checked={formData.dateFin}
                                            onChange={() => handleCheckboxChange('dateFin')}
                                            disabled={loading}
                                        />
                                        <span className="checkmark"></span>
                                        <span className="checkbox-label">{t.contenuMail.dateFin}</span>
                                    </label>

                                    <label className="checkbox-card">
                                        <input
                                            type="checkbox"
                                            checked={formData.motif}
                                            onChange={() => handleCheckboxChange('motif')}
                                            disabled={loading}
                                        />
                                        <span className="checkmark"></span>
                                        <span className="checkbox-label">{t.contenuMail.motif}</span>
                                    </label>

                                    <label className="checkbox-card">
                                        <input
                                            type="checkbox"
                                            checked={formData.dateReprise}
                                            onChange={() => handleCheckboxChange('dateReprise')}
                                            disabled={loading}
                                        />
                                        <span className="checkmark"></span>
                                        <span className="checkbox-label">{t.contenuMail.dateReprise}</span>
                                    </label>
                                </div>

                                {/* Colonne 3 */}
                                <div className="space-y-3">
                                    <label className="checkbox-card">
                                        <input
                                            type="checkbox"
                                            checked={formData.poste}
                                            onChange={() => handleCheckboxChange('poste')}
                                            disabled={loading}
                                        />
                                        <span className="checkmark"></span>
                                        <span className="checkbox-label">{t.contenuMail.poste}</span>
                                    </label>

                                    <label className="checkbox-card">
                                        <input
                                            type="checkbox"
                                            checked={formData.dateCreation}
                                            onChange={() => handleCheckboxChange('dateCreation')}
                                            disabled={loading}
                                        />
                                        <span className="checkmark"></span>
                                        <span className="checkbox-label">{t.contenuMail.dateCreation}</span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Remerciement */}
                        <div className="form-section">
                            <h3 className="form-section-title">
                                <span className="section-badge"></span>
                                {t.contenuMail.thanksSection}
                            </h3>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="remerciement">
                                        {t.contenuMail.remerciement}
                                    </label>
                                    <textarea
                                        id="remerciement"
                                        value={formData.remerciement}
                                        onChange={(e) => handleChange('remerciement', e.target.value)}
                                        placeholder={t.contenuMail.thanksPlaceholder}
                                        rows={2}
                                        disabled={loading}
                                        className="resize-none"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Copie Mail */}
                        <div className="form-section">
                            <h3 className="form-section-title">
                                <span className="section-badge"></span>
                                {t.contenuMail.mailCopySection}
                            </h3>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="mailCCi">
                                        {t.contenuMail.mailCopy}
                                    </label>
                                    <input
                                        id="mailCCi"
                                        type="text"
                                        value={formData.mailCCi}
                                        onChange={(e) => handleChange('mailCCi', e.target.value)}
                                        placeholder="email1@example.com;email2@example.com"
                                        disabled={loading}
                                    />
                                    <small className="text-gray-500 text-sm mt-1 block">
                                        {t.contenuMail.mailCopyHint}
                                    </small>
                                </div>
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
                            disabled={!formData.entete.trim() || !formData.idEtape}
                        >
                            {isEditing ? t.common.save : t.common.create}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};