import { useState, useEffect } from 'react';
import { Modal } from '../../../../components/common/Modal/Modal';
import type { ModalField } from '../../../../components/common/Modal/Modal';
import { Button } from '../../../parametres/common/Button';
import { useTranslation } from '../../../../hooks/useTranslation';
import type { NatureCongeConfig, CreateNatureCongeConfig } from '../../../../types/natureconge/natureCongeTypes';

interface CreateNatureCongeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: CreateNatureCongeConfig) => void;
    loading?: boolean;
    nature?: NatureCongeConfig | null;
}

export const CreateNatureCongeModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    nature = null
}: CreateNatureCongeModalProps) => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState<CreateNatureCongeConfig>({
        idNature: 0,
        codeNE: '',
        code: '',
        intitule: '',
        piece: 0,
        idFamille: 0,
        enSommeil: 0,
        optionAbs: 0,
        cum: '',
        valeur: '',
        codeCorrespond: '',
        assiduite: 0,
        enValide: 0,
        vliaison: '',
        afficher: 0,
        saisir: 0,
        planning: 0,
        hTrav: 0,
        depassement: 0,
        niveau: 0,
        notifier: 0
    });

    // Initialiser le formulaire quand le modal s'ouvre
    useEffect(() => {
        if (isOpen) {
            if (nature) {
                setFormData({
                    idNature: nature.idNature,
                    codeNE: nature.codeNE || '',
                    code: nature.code || '',
                    intitule: nature.intitule || '',
                    piece: nature.piece || 0,
                    idFamille: nature.idFamille || 0,
                    enSommeil: nature.enSommeil || 0,
                    optionAbs: nature.optionAbs || 0,
                    cum: nature.cum || '',
                    valeur: nature.valeur || '',
                    codeCorrespond: nature.codeCorrespond || '',
                    assiduite: nature.assiduite || 0,
                    enValide: nature.enValide || 0,
                    vliaison: nature.vliaison || '',
                    afficher: nature.afficher || 0,
                    saisir: nature.saisir || 0,
                    planning: nature.planning || 0,
                    hTrav: nature.hTrav || 0,
                    depassement: nature.depassement || 0,
                    niveau: nature.niveau || 0,
                    notifier: nature.notifier || 0
                });
            } else {
                setFormData({
                    idNature: 0,
                    codeNE: '',
                    code: '',
                    intitule: '',
                    piece: 0,
                    idFamille: 0,
                    enSommeil: 0,
                    optionAbs: 0,
                    cum: '',
                    valeur: '',
                    codeCorrespond: '',
                    assiduite: 0,
                    enValide: 0,
                    vliaison: '',
                    afficher: 0,
                    saisir: 0,
                    planning: 0,
                    hTrav: 0,
                    depassement: 0,
                    niveau: 0,
                    notifier: 0
                });
            }
        }
    }, [nature, isOpen]);

    const handleChange = (field: keyof CreateNatureCongeConfig, value: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // Configuration des champs pour le Modal générique
    const getFields = (): ModalField[] => [
        {
            name: 'code',
            type: 'text',
            label: 'Code nature',
            required: true,
            placeholder: 'Code nature',
            disabled: !!nature // Lecture seule en édition
        },
        {
            name: 'codeCorrespond',
            type: 'text',
            label: 'Code Correspondance',
            placeholder: 'Code correspondance'
        },
        {
            name: 'intitule',
            type: 'text',
            label: 'Intitulé',
            required: true,
            placeholder: 'Intitulé de la nature de congé'
        },
        {
            name: 'valeur',
            type: 'text',
            label: 'Valeur',
            placeholder: 'Valeur'
        },
        {
            name: 'idFamille',
            type: 'select',
            label: 'Famille',
            options: [
                { value: 0, label: 'Aucune famille' },
                // Ajouter dynamiquement les options de famille
            ]
        },
        {
            name: 'cum',
            type: 'select',
            label: 'Périodicité',
            options: [
                { value: '', label: 'Choisir' },
                { value: 'M', label: 'Mensuelle' },
                { value: 'A', label: 'Annuelle' },
                { value: 'P', label: 'Ponctuelle' }
            ]
        },
        {
            name: 'optionAbs',
            type: 'checkbox',
            label: 'Payé'
        },
        {
            name: 'assiduite',
            type: 'checkbox',
            label: 'Non assiduité'
        },
        {
            name: 'piece',
            type: 'checkbox',
            label: 'PJ non requis'
        },
        {
            name: 'enSommeil',
            type: 'checkbox',
            label: 'En Sommeil'
        },
        {
            name: 'enValide',
            type: 'checkbox',
            label: 'Soumis à validation'
        },
        {
            name: 'notifier',
            type: 'checkbox',
            label: 'Notifier valideur'
        },
        {
            name: 'afficher',
            type: 'checkbox',
            label: 'Affiche comme demande'
        },
        {
            name: 'planning',
            type: 'checkbox',
            label: 'Indépendant du planning'
        },
        {
            name: 'saisir',
            type: 'checkbox',
            label: 'Autoriser la saisie'
        },
        {
            name: 'hTrav',
            type: 'checkbox',
            label: 'Dépendant Heure de travail'
        },
        {
            name: 'depassement',
            type: 'checkbox',
            label: 'Autoriser solde négatif'
        },
        {
            name: 'niveau',
            type: 'select',
            label: 'Niveau d\'autorisation',
            options: [
                { value: 0, label: 'Choisir' },
                { value: 1, label: 'Niveau 1' },
                { value: 2, label: 'Niveau 2' },
                { value: 3, label: 'Niveau 3' }
            ]
        },
        {
            name: 'vliaison',
            type: 'select',
            label: 'Variable de liaison',
            options: [
                { value: '', label: 'Variables' },
                // Ajouter dynamiquement les options de variables
            ]
        }
    ];

    // Fonction de validation
    const validate = (data: any) => {
        return !!(data.code?.trim() && data.intitule?.trim());
    };

    const title = nature ?
        `Modifier la nature de congé - ${nature.code}` :
        'Nouvelle nature de congé';

    // Render personnalisé pour organiser les checkboxes en colonnes
    const renderFooter = () => (
        <div className="modal-actions">
            <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={loading}
            >
                {t.common.cancel}
            </Button>
            <Button
                type="submit"
                variant="primary"
                loading={loading}
                disabled={!formData.code.trim() || !formData.intitule.trim()}
            >
                {nature ? t.common.save : t.common.create}
            </Button>
        </div>
    );

    // Custom render pour les champs (optionnel - pour un layout spécial)
    const customRender = (field: ModalField, value: any, onChange: (value: any) => void) => {
        if (field.type === 'checkbox') {
            return (
                <div className="checkbox-group-item">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={Boolean(value)}
                            onChange={(e) => onChange(e.target.checked ? 1 : 0)}
                            disabled={loading}
                        />
                        {field.label}
                    </label>
                </div>
            );
        }
        return null;
    };

    // Créer les champs avec render custom pour les checkboxes
    const fieldsWithCustomRender = getFields().map(field => ({
        ...field,
        render: field.type === 'checkbox' ? customRender : undefined
    }));

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            onSubmit={onSubmit}
            loading={loading}
            title={title}
            fields={fieldsWithCustomRender}
            initialData={formData}
            validate={validate}
            mode={nature ? 'edit' : 'create'}
            renderFooter={renderFooter}
        />
    );
};