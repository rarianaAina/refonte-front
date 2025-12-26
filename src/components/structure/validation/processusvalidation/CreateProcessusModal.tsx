import { useState, useEffect } from 'react';
import { Button } from '../../../parametres/common/Button';
import { useTranslation } from '../../../../hooks/useTranslation';
import type {
    ProcessusValidation,
    CreateProcessusValidationData,
    ProcessusEtape,
    ProcessusNature
} from '../../../../types/structure/validation/processusvalidation/processusValidationTypes';
import type { EtapeValidation } from '../../../../types/structure/validation/etapevalidation/etapeValidationTypes';
import type { NatureCongeConfig } from '../../../../types/natureconge/natureCongeTypes';
import { usePopulations } from '../../../../hooks/structure/population/usePopulation';
import { useDepartement } from '../../../../hooks/structure/organisation/useDepartement';
import { processusEtapeService } from '../../../../services/structure/validation/processusvalidation/processusetape/processusEtapeService';
import { processusNatureService } from '../../../../services/structure/validation/processusvalidation/processusnature/processusNatureService';
import { AddEtapeForm } from './AddEtapeForm';
import { AddEvenementForm } from './AddEvenementForm';
import '../../../../styles/CreateProcessusModal.css';

interface CreateProcessusModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: CreateProcessusValidationData & {
        etapes: ProcessusEtape[];
        natures: ProcessusNature[];
    }) => void;
    processus?: ProcessusValidation | null;
    etapes: EtapeValidation[];
    natureConges: NatureCongeConfig[];
    etapesLoading: boolean;
    natureCongesLoading: boolean;
}

export const CreateProcessusModal = ({
    isOpen,
    onClose,
    onSubmit,
    processus = null,
    etapes,
    natureConges,
    etapesLoading,
    natureCongesLoading
}: CreateProcessusModalProps) => {
    const { t } = useTranslation();
    const { populations, loading: populationsLoading } = usePopulations();
    const { departements, loading: departementsLoading } = useDepartement();

    // Données du processus
    const [formData, setFormData] = useState<CreateProcessusValidationData>({
        idProcessus: 0,
        nomProc: '',
        idPopulation: null,
        idDepartement: null,
        structure: 0
    });

    const [selectedType, setSelectedType] = useState<'population' | 'departement' | ''>('');
    const [processusEtapes, setProcessusEtapes] = useState<ProcessusEtape[]>([]);
    const [processusNatures, setProcessusNatures] = useState<ProcessusNature[]>([]);
    const [loadingEtapes, setLoadingEtapes] = useState(false);
    const [loadingNatures, setLoadingNatures] = useState(false);
    const [showAddEtapeForm, setShowAddEtapeForm] = useState(false);
    const [showAddNatureForm, setShowAddNatureForm] = useState(false);

    // Charger les données existantes en mode édition
    useEffect(() => {
        if (processus) {
            console.log('Chargement des données pour modification:', processus);

            // Remplir les données du processus
            setFormData({
                idProcessus: processus.idProcessus || 0,
                nomProc: processus.nomProc || '',
                idPopulation: processus.idPopulation || null,
                idDepartement: processus.idDepartement || null,
                structure: processus.structure || 0
            });

            // Déterminer le type
            if (processus.idPopulation && processus.idPopulation > 0) {
                setSelectedType('population');
            } else if (processus.idDepartement && processus.idDepartement > 0) {
                setSelectedType('departement');
            } else {
                setSelectedType('');
            }

            // Charger les étapes existantes
            loadProcessusEtapes(processus.idProcessus);
            // Charger les natures existantes
            loadProcessusNatures(processus.idProcessus);
        } else {
            resetForm();
        }
    }, [processus, isOpen]);

    const loadProcessusEtapes = async (idProcessus: number) => {
        if (!idProcessus || idProcessus === 0) {
            console.log('ID processus invalide pour charger les étapes:', idProcessus);
            setProcessusEtapes([]);
            return;
        }

        try {
            setLoadingEtapes(true);
            console.log('Chargement des étapes pour le processus:', idProcessus);

            const etapes = await processusEtapeService.getProcessusEtapes(idProcessus);
            console.log('Étapes chargées:', etapes);

            // Mapper les étapes pour s'assurer qu'elles ont le bon format
            const formattedEtapes = etapes.map((etape, index) => ({
                idProcEtape: etape.idProcEtape || 0,
                idProcessus: etape.idProcessus || idProcessus,
                idEtape: etape.idEtape || 0,
                initFinal: etape.initFinal || 0,
                ordre: etape.ordre || (index + 1)
            }));

            setProcessusEtapes(formattedEtapes);
        } catch (error) {
            console.error('Erreur lors du chargement des étapes:', error);
            setProcessusEtapes([]);
        } finally {
            setLoadingEtapes(false);
        }
    };

    const loadProcessusNatures = async (idProcessus: number) => {
        if (!idProcessus || idProcessus === 0) {
            console.log('ID processus invalide pour charger les natures:', idProcessus);
            setProcessusNatures([]);
            return;
        }

        try {
            setLoadingNatures(true);
            console.log('Chargement des natures pour le processus:', idProcessus);

            const natures = await processusNatureService.getProcessusNatures(idProcessus, 0);
            console.log('Natures chargées:', natures);

            const formattedNatures = natures.map((nature) => ({
                idProcNature: nature.idProcNature || 0,
                idProcessus: nature.idProcessus || idProcessus,
                idNature: nature.idNature || 0
            }));

            setProcessusNatures(formattedNatures);
        } catch (error) {
            console.error('Erreur lors du chargement des natures:', error);
            setProcessusNatures([]);
        } finally {
            setLoadingNatures(false);
        }
    };

    const resetForm = () => {
        console.log('Réinitialisation du formulaire');
        setFormData({
            idProcessus: 0,
            nomProc: '',
            idPopulation: null,
            idDepartement: null,
            structure: 0
        });
        setSelectedType('');
        setProcessusEtapes([]);
        setProcessusNatures([]);
        setShowAddEtapeForm(false);
        setShowAddNatureForm(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        if (!formData.nomProc.trim()) {
            alert('Le nom du processus est obligatoire');
            return;
        }

        if (!selectedType) {
            alert('Veuillez sélectionner un type de validation');
            return;
        }

        if (selectedType === 'population' && (!formData.idPopulation || formData.idPopulation === 0)) {
            alert('Veuillez sélectionner une population');
            return;
        }

        if (selectedType === 'departement' && (!formData.idDepartement || formData.idDepartement === 0)) {
            alert('Veuillez sélectionner un département');
            return;
        }

        // Préparer les données pour l'API processus
        const submitData = {
            idProcessus: formData.idProcessus,
            nomProc: formData.nomProc.trim(),
            structure: formData.structure,
            idPopulation: selectedType === 'population' ? formData.idPopulation : null,
            idDepartement: selectedType === 'departement' ? formData.idDepartement : null,
            etapes: processusEtapes,
            natures: processusNatures
        };

        console.log('Données envoyées pour processus:', submitData);
        onSubmit(submitData);
    };

    const handleTypeChange = (type: 'population' | 'departement') => {
        setSelectedType(type);
        setFormData(prev => ({
            ...prev,
            idPopulation: null,
            idDepartement: null
        }));
    };

    const handlePopulationChange = (value: string) => {
        const id = value === "" ? null : parseInt(value);
        setFormData(prev => ({
            ...prev,
            idPopulation: id,
            idDepartement: null
        }));
    };

    const handleDepartementChange = (value: string) => {
        const id = value === "" ? null : parseInt(value);
        setFormData(prev => ({
            ...prev,
            idDepartement: id,
            idPopulation: null
        }));
    };

    const handleAddEtape = (etapeData: { idEtape: number; ordre: number; initFinal: number }) => {
        const newEtape: ProcessusEtape = {
            idProcEtape: 0,
            idProcessus: processus?.idProcessus || 0,
            idEtape: etapeData.idEtape,
            initFinal: etapeData.initFinal,
            ordre: processusEtapes.length + 1
        };
        console.log('Ajout d\'une étape:', newEtape);
        setProcessusEtapes([...processusEtapes, newEtape]);
        setShowAddEtapeForm(false);
    };

    const handleAddNature = (natureData: { idNatureConge: number }) => {
        const newNature: ProcessusNature = {
            idProcNature: 0,
            idProcessus: processus?.idProcessus || 0,
            idNature: natureData.idNatureConge
        };
        console.log('Ajout d\'une nature:', newNature);
        setProcessusNatures([...processusNatures, newNature]);
        setShowAddNatureForm(false);
    };

    const handleRemoveEtape = (index: number) => {
        console.log('Suppression de l\'étape à l\'index:', index);
        const newEtapes = [...processusEtapes];
        newEtapes.splice(index, 1);
        // Recalculer l'ordre
        newEtapes.forEach((etape, idx) => {
            etape.ordre = idx + 1;
        });
        setProcessusEtapes(newEtapes);
    };

    const handleRemoveNature = (index: number) => {
        console.log('Suppression de la nature à l\'index:', index);
        const newNatures = [...processusNatures];
        newNatures.splice(index, 1);
        setProcessusNatures(newNatures);
    };

    if (!isOpen) return null;

    const isEditMode = !!processus;
    const isLoading = populationsLoading || departementsLoading || loadingEtapes || loadingNatures;

    console.log('État du modal:', {
        isEditMode,
        processusId: processus?.idProcessus,
        nombreEtapes: processusEtapes.length,
        etapes: processusEtapes,
        nombreNatures: processusNatures.length,
        natures: processusNatures,
        isLoading
    });

    return (
        <div className="processus-modal-overlay">
            <div className="processus-modal processus-modal-fullpage">
                <div className="processus-modal-header">
                    <h2 className="processus-modal-title">
                        {isEditMode ? `Modifier le processus: ${processus?.nomProc}` : 'Nouveau processus de validation'}
                    </h2>
                    <button className="processus-modal-close" onClick={onClose}>×</button>
                </div>

                <form onSubmit={handleSubmit} className="processus-modal-form">
                    <div className="processus-form-grid">
                        {/* Section: Informations de base */}
                        <div className="processus-form-section processus-section-main">
                            <h3 className="processus-section-title">Informations du processus</h3>

                            <div className="processus-form-group">
                                <label htmlFor="nomProc" className="processus-required-label">Nom du Processus *</label>
                                <input
                                    id="nomProc"
                                    type="text"
                                    className="processus-form-input"
                                    value={formData.nomProc}
                                    onChange={(e) => setFormData({ ...formData, nomProc: e.target.value })}
                                    placeholder="Entrez le nom du processus"
                                    required
                                    disabled={isLoading}
                                />
                            </div>

                            <div className="processus-form-group">
                                <label className="processus-required-label">Type de validation *</label>
                                <div className="processus-radio-group">
                                    <label className="processus-radio-label">
                                        <input
                                            type="radio"
                                            className="processus-radio-input"
                                            name="type"
                                            value="population"
                                            checked={selectedType === 'population'}
                                            onChange={() => handleTypeChange('population')}
                                            disabled={isLoading}
                                        />
                                        <span className="processus-radio-text">Population</span>
                                    </label>
                                    <label className="processus-radio-label">
                                        <input
                                            type="radio"
                                            className="processus-radio-input"
                                            name="type"
                                            value="departement"
                                            checked={selectedType === 'departement'}
                                            onChange={() => handleTypeChange('departement')}
                                            disabled={isLoading}
                                        />
                                        <span className="processus-radio-text">Département</span>
                                    </label>
                                </div>
                            </div>

                            {selectedType === 'population' && (
                                <div className="processus-form-group">
                                    <label htmlFor="idPopulation" className="processus-required-label">Population *</label>
                                    <select
                                        id="idPopulation"
                                        className="processus-form-select"
                                        value={formData.idPopulation || ""}
                                        onChange={(e) => handlePopulationChange(e.target.value)}
                                        required
                                        disabled={isLoading}
                                    >
                                        <option value="">Sélectionner une population</option>
                                        {populations.map((population) => (
                                            <option key={population.idPopulation} value={population.idPopulation}>
                                                {population.intitule}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            {selectedType === 'departement' && (
                                <div className="processus-form-group">
                                    <label htmlFor="idDepartement" className="processus-required-label">Département *</label>
                                    <select
                                        id="idDepartement"
                                        className="processus-form-select"
                                        value={formData.idDepartement || ""}
                                        onChange={(e) => handleDepartementChange(e.target.value)}
                                        required
                                        disabled={isLoading}
                                    >
                                        <option value="">Sélectionner un département</option>
                                        {departements.map((departement) => (
                                            <option key={departement.idDepartement} value={departement.idDepartement}>
                                                {departement.intitule}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}
                        </div>

                        {/* Section: Étapes */}
                        <div className="processus-form-section processus-section-etapes">
                            <div className="processus-section-header">
                                <h3 className="processus-section-title">Étapes de validation</h3>
                                <div className="processus-section-actions">
                                    {loadingEtapes && (
                                        <span className="processus-loading-text">
                                            Chargement des étapes...
                                        </span>
                                    )}
                                    {!showAddEtapeForm && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setShowAddEtapeForm(true)}
                                            disabled={etapesLoading || loadingEtapes}
                                        >
                                            + Ajouter étape
                                        </Button>
                                    )}
                                </div>
                            </div>

                            {/* Formulaire d'ajout d'étape intégré */}
                            {showAddEtapeForm && (
                                <div className="processus-add-etape-container">
                                    <AddEtapeForm
                                        etapes={etapes}
                                        onCancel={() => setShowAddEtapeForm(false)}
                                        onSubmit={handleAddEtape}
                                        loading={etapesLoading}
                                    />
                                </div>
                            )}

                            {loadingEtapes ? (
                                <div className="processus-loading-state">
                                    <p className="processus-loading-message">Chargement des étapes existantes...</p>
                                </div>
                            ) : processusEtapes.length === 0 ? (
                                <div className="processus-empty-state">
                                    <p className="processus-empty-message">
                                        Aucune étape {isEditMode ? 'trouvée' : 'ajoutée'}
                                    </p>
                                    {isEditMode && (
                                        <p className="processus-help-text">
                                            Ce processus n'a pas encore d'étapes configurées.
                                        </p>
                                    )}
                                </div>
                            ) : (
                                <div className="processus-table-container">
                                    <table className="processus-mini-table">
                                        <thead className="processus-table-head">
                                            <tr>
                                                <th className="processus-table-header">Ordre</th>
                                                <th className="processus-table-header">Étape</th>
                                                <th className="processus-table-header">Type</th>
                                                <th className="processus-table-header">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="processus-table-body">
                                            {processusEtapes.map((procEtape, index) => {
                                                const etape = etapes.find(e => e.idEtape === procEtape.idEtape);
                                                return (
                                                    <tr key={procEtape.idProcEtape || index} className="processus-table-row">
                                                        <td className="processus-table-cell">{procEtape.ordre}</td>
                                                        <td className="processus-table-cell">
                                                            <div className="processus-etape-name">
                                                                {etape?.nomEtape || `Étape ID: ${procEtape.idEtape}`}
                                                                {!etape && (
                                                                    <span className="processus-etape-notfound">
                                                                        (non trouvée)
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </td>
                                                        <td className="processus-table-cell">
                                                            <span className={`processus-etape-badge ${procEtape.initFinal === 1 ? 'processus-etape-badge-final' : 'processus-etape-badge-initial'}`}>
                                                                {procEtape.initFinal === 1 ? 'Finale' : 'Initiale'}
                                                            </span>
                                                        </td>
                                                        <td className="processus-table-cell">
                                                            <Button
                                                                variant="danger"
                                                                size="sm"
                                                                onClick={() => handleRemoveEtape(index)}
                                                            >
                                                                Supprimer
                                                            </Button>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                    <div className="processus-table-footer">
                                        <p className="processus-table-summary">
                                            {processusEtapes.length} étape{processusEtapes.length > 1 ? 's' : ''} configurée{processusEtapes.length > 1 ? 's' : ''}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Section: Natures */}
                        <div className="processus-form-section processus-section-natures">
                            <div className="processus-section-header">
                                <h3 className="processus-section-title">Événements déclencheurs (Natures de congé)</h3>
                                <div className="processus-section-actions">
                                    {!showAddNatureForm && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setShowAddNatureForm(true)}
                                            disabled={natureCongesLoading}
                                        >
                                            + Ajouter une nature
                                        </Button>
                                    )}
                                </div>
                            </div>

                            {/* Formulaire d'ajout de nature intégré */}
                            {showAddNatureForm && (
                                <div className="processus-add-nature-container">
                                    <AddEvenementForm
                                        natureConges={natureConges}
                                        onCancel={() => setShowAddNatureForm(false)}
                                        onSubmit={handleAddNature}
                                        loading={natureCongesLoading}
                                    />
                                </div>
                            )}

                            {loadingNatures ? (
                                <div className="processus-loading-state">
                                    <p className="processus-loading-message">Chargement des natures existantes...</p>
                                </div>
                            ) : processusNatures.length === 0 ? (
                                <div className="processus-empty-state">
                                    <p className="processus-empty-message">Aucune nature de congé ajoutée</p>
                                    <p className="processus-help-text">
                                        Les natures de congé déclenchent le processus de validation
                                    </p>
                                </div>
                            ) : (
                                <div className="processus-table-container">
                                    <table className="processus-mini-table">
                                        <thead className="processus-table-head">
                                            <tr>
                                                <th className="processus-table-header">Nature de congé</th>
                                                <th className="processus-table-header">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="processus-table-body">
                                            {processusNatures.map((procNature, index) => {
                                                const natureConge = natureConges.find(n => n.idNature === procNature.idNature);
                                                return (
                                                    <tr key={index} className="processus-table-row">
                                                        <td className="processus-table-cell">
                                                            {natureConge?.intitule || `Nature ID: ${procNature.idNature}`}
                                                            {!natureConge && (
                                                                <span className="processus-etape-notfound">
                                                                    (non trouvée)
                                                                </span>
                                                            )}
                                                        </td>
                                                        <td className="processus-table-cell">
                                                            <Button
                                                                variant="danger"
                                                                size="sm"
                                                                onClick={() => handleRemoveNature(index)}
                                                            >
                                                                Supprimer
                                                            </Button>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                    <div className="processus-table-footer">
                                        <p className="processus-table-summary">
                                            {processusNatures.length} nature{processusNatures.length > 1 ? 's' : ''} de congé configurée{processusNatures.length > 1 ? 's' : ''}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="processus-modal-actions">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            disabled={isLoading}
                        >
                            {t.common.cancel}
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            loading={isLoading}
                            disabled={isLoading ||
                                !formData.nomProc.trim() ||
                                !selectedType ||
                                (selectedType === 'population' && !formData.idPopulation) ||
                                (selectedType === 'departement' && !formData.idDepartement)}
                        >
                            {isEditMode ? t.common.save : 'Créer le processus'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};