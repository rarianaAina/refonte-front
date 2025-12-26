import { useState, useEffect } from 'react';
import { Modal } from '../../common/Modal/Modal';
import type { ModalField } from '../../common/Modal/Modal';
import type { Sanction, CreateSanctionData } from '../../../types/structure/sanction/sanctionTypes';
import { useTypeSanctions } from '../../../hooks/structure/typesanction/useTypeSanctions';
import { useProcessusValidation } from '../../../hooks/structure/validation/processusvalidation/useProcessusValidation';

interface CreateSanctionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: CreateSanctionData) => void;
    loading?: boolean;
    sanction?: Sanction | null;
}

export const CreateSanctionModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    sanction = null
}: CreateSanctionModalProps) => {
    const { typeSanctions, loading: loadingTypes } = useTypeSanctions();
    const { processusValidation, loading: loadingProcessus } = useProcessusValidation();

    // Champs pour le modal réutilisable
    const fields: ModalField[] = [
        {
            name: 'codeSanction',
            type: 'text',
            label: 'Code',
            required: true,
            placeholder: 'Code de la sanction'
        },
        {
            name: 'intitule',
            type: 'text',
            label: 'Intitulé',
            required: true,
            placeholder: 'Intitulé de la sanction'
        },
        {
            name: 'idTypeSanction',
            type: 'select',
            label: 'Type de sanction',
            required: true,
            options: typeSanctions.map(type => ({
                value: type.idTypeSanction,
                label: type.intitule
            })),
            loading: loadingTypes
        },
        {
            name: 'validite',
            type: 'number',
            label: 'Validité (jours)',
            min: 0
        },
        {
            name: 'duree',
            type: 'number',
            label: 'Durée (jours)',
            min: 0
        },
        {
            name: 'impactPaie',
            type: 'checkbox',
            label: 'Impact paie',
            // Conversion pour le checkbox : true/false ↔ 1/0
            transformValue: (value: any) => value === 1,
            transformSubmit: (value: boolean) => value ? 1 : 0
        },
        {
            name: 'impactAbsence',
            type: 'checkbox',
            label: 'Impact absence',
            transformValue: (value: any) => value === 1,
            transformSubmit: (value: boolean) => value ? 1 : 0
        },
        {
            name: 'validation',
            type: 'select',
            label: 'Processus de validation',
            options: [
                { value: '', label: 'Sélectionner un processus de validation' },
                ...processusValidation.map(processus => ({
                    value: processus.idProcessus,
                    label: processus.nomProc
                }))
            ],
            loading: loadingProcessus
        }
    ];

    // Données initiales pour le modal
    const initialData = sanction ? {
        codeSanction: sanction.codeSanction,
        intitule: sanction.intitule,
        idTypeSanction: sanction.idTypeSanction,
        validite: sanction.validite,
        duree: sanction.duree,
        impactPaie: sanction.impactPaie, // 0 ou 1
        impactAbsence: sanction.impactAbsence, // 0 ou 1
        validation: sanction.validation
    } : {};

    const title = sanction ? 'Modifier la sanction' : 'Nouvelle sanction';

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            onSubmit={onSubmit}
            loading={loading}
            title={title}
            fields={fields}
            initialData={initialData}
            mode={sanction ? 'edit' : 'create'}
        />
    );
};