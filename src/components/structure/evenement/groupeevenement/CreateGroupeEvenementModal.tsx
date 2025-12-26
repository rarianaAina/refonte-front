import { Modal } from '../../../../components/common/Modal/Modal';
import type { ModalField } from '../../../../components/common/Modal/Modal';
import { useTranslation } from '../../../../hooks/useTranslation';
import type { Groupe } from '../../../../types/structure/groupeevenement/groupeEvenementTypes';

interface CreateGroupeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
    loading?: boolean;
    groupe?: Groupe | null;
}

export const CreateGroupeModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    groupe
}: CreateGroupeModalProps) => {
    const { t } = useTranslation();

    const fields: ModalField[] = [
        {
            name: 'code',
            type: 'text',
            label: 'Code',
            required: true,
            placeholder: 'Code du groupe',
            disabled: !!groupe // Lecture seule en mode édition
        },
        {
            name: 'nom',
            type: 'text',
            label: 'Intitulé',
            required: true,
            placeholder: 'Intitulé du groupe'
        }
    ];

    const initialData = groupe ? {
        idGroupAbs: groupe.idGroupAbs || 0,
        code: groupe.code || '',
        nom: groupe.nom || ''
    } : {
        idGroupAbs: 0,
        code: '',
        nom: ''
    };

    const title = groupe ?
        `Modifier le groupe - ${groupe.code}` :
        'Nouveau groupe';

    // Fonction de validation pour empêcher la soumission si code vide
    const validate = (formData: any) => {
        return !!(formData.code?.trim() && formData.nom?.trim());
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            onSubmit={onSubmit}
            loading={loading}
            title={title}
            fields={fields}
            initialData={initialData}
            validate={validate}
            mode={groupe ? 'edit' : 'create'}
        />
    );
};