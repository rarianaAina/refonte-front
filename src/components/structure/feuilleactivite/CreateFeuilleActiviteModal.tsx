import { Modal } from '../../common/Modal/Modal';
import type { ModalField } from '../../common/Modal/Modal';
import type { ModelActivite } from '../../../types/structure/feuilleactivite/feuilleActiviteTypes';

interface CreateModeleActiviteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
    loading?: boolean;
    modele?: ModelActivite | null;
}

export const CreateModeleActiviteModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    modele = null
}: CreateModeleActiviteModalProps) => {
    const fields: ModalField[] = [
        {
            name: 'code',
            type: 'text',
            label: 'Code',
            required: true,
            placeholder: 'Code du modèle'
        },
        {
            name: 'intitule',
            type: 'text',
            label: 'Intitulé',
            required: true,
            placeholder: 'Intitulé du modèle'
        }
    ];

    const initialData = modele ? {
        code: modele.code,
        intitule: modele.intitule
    } : {};

    const title = modele ? 'Modifier le modèle d\'activité' : 'Nouveau modèle d\'activité';

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            onSubmit={onSubmit}
            loading={loading}
            title={title}
            fields={fields}
            initialData={initialData}
            mode={modele ? 'edit' : 'create'}
        />
    );
};