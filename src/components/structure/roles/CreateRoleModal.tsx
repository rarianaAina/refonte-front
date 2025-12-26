import { Modal } from '../../common/Modal/Modal';
import type { ModalField } from '../../common/Modal/Modal';
import type { RoleData } from '../../../types/structure/roles/rolesTypes';

interface CreateRoleModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
    loading?: boolean;
    role?: RoleData | null;
}

export const CreateRoleModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    role = null
}: CreateRoleModalProps) => {
    const fields: ModalField[] = [
        {
            name: 'intitule',
            type: 'text',
            label: 'Intitulé',
            required: true,
            placeholder: 'Intitulé du rôle'
        }
    ];

    const initialData = role ? {
        intitule: role.intitule
    } : {};

    const title = role ? 'Modifier le rôle' : 'Nouveau rôle';

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            onSubmit={onSubmit}
            loading={loading}
            title={title}
            fields={fields}
            initialData={initialData}
            mode={role ? 'edit' : 'create'}
        />
    );
};