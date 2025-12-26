import { useEffect } from 'react';
import { Modal } from '../../common/Modal/Modal';
import type { ModalField } from '../../common/Modal/Modal';
import type { Evenement } from '../../../types/structure/reglecalcul/evenementTypes';

interface CreateEvenementModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
    loading?: boolean;
    evenement?: Evenement | null;
}

export const CreateEvenementModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    evenement = null
}: CreateEvenementModalProps) => {
    // Configuration des champs du formulaire
    const fields: ModalField[] = [
        {
            name: 'code',
            type: 'text',
            label: 'Code',
            required: true,
            placeholder: 'Code de l\'événement'
        },
        {
            name: 'intitule',
            type: 'text',
            label: 'Nature',
            required: true,
            placeholder: 'Nature de l\'événement'
        },
        {
            name: 'milieuFin',
            type: 'select',
            label: 'Milieu/Fin',
            required: true,
            options: [
                { value: 'M', label: 'Milieu' },
                { value: 'F', label: 'Fin' },
                { value: 'MF', label: 'Milieu-Fin' }
            ]
        }
    ];

    // Données initiales pour l'édition
    const initialData = evenement ? {
        code: evenement.code,
        intitule: evenement.intitule,
        milieuFin: evenement.milieuFin
    } : {};

    const title = evenement ? 'Modifier l\'événement' : 'Nouvel événement';

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            onSubmit={onSubmit}
            loading={loading}
            title={title}
            fields={fields}
            initialData={initialData}
            mode={evenement ? 'edit' : 'create'}
        />
    );
};