import { Modal } from '../../../../components/common/Modal/Modal';
import type { ModalField } from '../../../../components/common/Modal/Modal';
import { useTranslation } from '../../../../hooks/useTranslation';
import type { Conge, CreateCongeData } from '../../../../types/traitement/activite/saisie/congeTypes';
import { useNatureEvenement } from '../../../../hooks/structure/evenement/natureevenement/useNatureEvenement';
import { useState, useEffect } from 'react';

interface CongeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => Promise<Conge | null>;
    loading?: boolean;
    conge?: Conge | null;
    mode?: 'nouveau' | 'en-masse' | 'modification';
}

export const CongeModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    conge = null,
    mode = 'nouveau'
}: CongeModalProps) => {
    const { t } = useTranslation();
    const { natures, loading: loadingNatures } = useNatureEvenement();
    const [soldeInfo, setSoldeInfo] = useState<{
        solde: number;
        fonction: string;
        etablissement: string;
    } | null>(null);

    // Charger les informations du solde
    useEffect(() => {
        const fetchSolde = async () => {
            if (conge?.matricule) {
                try {
                    const response = await fetch(`/api/employe/${conge.matricule}/solde`);
                    if (response.ok) {
                        const data = await response.json();
                        setSoldeInfo(data);
                    }
                } catch (error) {
                    console.error('Erreur chargement solde:', error);
                }
            }
        };

        if (conge) {
            fetchSolde();
        }
    }, [conge]);

    // Préparer les options pour les selects
    const natureOptions = [
        { value: '', label: '- Nature d\'événement -' },
        ...natures.map(nature => ({
            value: nature.idNature.toString(),
            label: nature.intitule
        }))
    ];

    const natureAbsenceOptions = [
        { value: '', label: '- Nature d\'absence -' },
        ...natures.map(nature => ({
            value: nature.idNature.toString(),
            label: nature.intitule
        }))
    ];

    const today = new Date().toISOString().split('T')[0];

    const fields: ModalField[] = [
        // Section informations employé
        {
            name: 'infoEmploye',
            type: 'info',
            label: 'Informations employé',
            value: soldeInfo ?
                `Établissement: ${soldeInfo.etablissement} | Fonction: ${soldeInfo.fonction} | Solde: ${soldeInfo.solde} jours` :
                'Renseignez le matricule pour voir les informations',
            className: 'conge-info-employe'
        },
        {
            name: 'dateSaisie',
            type: 'info',
            label: 'Date de saisie',
            value: new Date().toLocaleDateString('fr-FR'),
            className: 'conge-date-saisie'
        },
        // Champs de saisie
        {
            name: 'matricule',
            type: 'text',
            label: 'Matricule',
            required: true,
            placeholder: 'Entrez le matricule',
            disabled: loading || !!conge,
            className: 'conge-matricule-field'
        },
        {
            name: 'idNatureEvenement',
            type: 'select',
            label: 'Nature d\'événement',
            required: true,
            options: natureOptions,
            disabled: loading || loadingNatures,
            className: 'conge-nature-evenement-field'
        },
        {
            name: 'idNatureAbsence',
            type: 'select',
            label: 'Nature d\'absence',
            options: natureAbsenceOptions,
            disabled: loading || loadingNatures,
            className: 'conge-nature-absence-field'
        },
        {
            name: 'dateDebut',
            type: 'date',
            label: 'Date de début',
            required: true,
            min: today,
            disabled: loading,
            className: 'conge-date-debut-field'
        },
        {
            name: 'dateFin',
            type: 'date',
            label: 'Date de fin',
            min: today,
            disabled: loading,
            className: 'conge-date-fin-field'
        },
        {
            name: 'dureeJours',
            type: 'number',
            label: 'Durée (en jours)',
            required: true,
            step: '0.5',
            min: '0.5',
            max: soldeInfo ? soldeInfo.solde.toString() : '365',
            placeholder: '0.5',
            disabled: loading,
            helpText: '0.5 = demi-jour',
            className: 'conge-duree-jours-field'
        },
        {
            name: 'dureeHeures',
            type: 'number',
            label: 'Durée (en heures)',
            min: '0',
            max: '8',
            placeholder: '0',
            disabled: loading,
            helpText: '1 jour = 8 heures',
            className: 'conge-duree-heures-field'
        },
        {
            name: 'motif',
            type: 'textarea',
            label: 'Motif',
            required: true,
            placeholder: 'Raison de la demande de congé',
            rows: 3,
            disabled: loading,
            className: 'conge-motif-field'
        },
        {
            name: 'pieceJointe',
            type: 'file',
            label: 'Pièce jointe',
            accept: '.pdf,.doc,.docx,.jpg,.jpeg,.png',
            helpText: 'Formats acceptés: PDF, DOC, DOCX, JPG, JPEG, PNG (max 5MB)',
            disabled: loading,
            className: 'conge-piece-jointe-field'
        }
    ];

    const getInitialData = () => {
        if (conge) {
            return {
                matricule: conge.matricule || '',
                idNatureEvenement: conge.idNatureEvenement?.toString() || '',
                idNatureAbsence: conge.idNatureAbsence?.toString() || '',
                dateDebut: conge.dateDebut || today,
                dateFin: conge.dateFin || '',
                dureeJours: conge.dureeJours || 0,
                dureeHeures: conge.dureeHeures || 0,
                motif: conge.motif || '',
                pieceJointe: null
            };
        }

        return {
            matricule: '',
            idNatureEvenement: '',
            idNatureAbsence: '',
            dateDebut: today,
            dateFin: '',
            dureeJours: 0,
            dureeHeures: 0,
            motif: '',
            pieceJointe: null
        };
    };

    const getTitle = () => {
        if (conge) return 'Modification de congé';
        switch (mode) {
            case 'en-masse': return 'Saisie de congé en masse';
            case 'modification': return 'Modification de congé';
            default: return 'Nouvelle demande de congé';
        }
    };

    // Handler personnalisé pour le submit avec gestion du fichier
    const handleSubmit = async (data: any) => {
        // Convertir les chaînes en nombres
        const processedData = {
            ...data,
            idNatureEvenement: data.idNatureEvenement ? parseInt(data.idNatureEvenement) : 0,
            idNatureAbsence: data.idNatureAbsence ? parseInt(data.idNatureAbsence) : null,
            dureeJours: parseFloat(data.dureeJours) || 0,
            dureeHeures: parseInt(data.dureeHeures) || 0,
            dateFin: data.dateFin || null
        };

        return await onSubmit(processedData);
    };

    // Vérifier si on peut soumettre
    const canSubmit = (data: any) => {
        return data.matricule && data.idNatureEvenement && data.dureeJours > 0;
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            onSubmit={handleSubmit}
            loading={loading}
            title={getTitle()}
            fields={fields}
            initialData={getInitialData()}
            mode={conge ? 'edit' : 'create'}
            canSubmit={canSubmit}
            submitLabel={conge ? 'Modifier' : 'Enregistrer'}
            cancelLabel="Retour"
            className="conge-modal-container"
        />
    );
};