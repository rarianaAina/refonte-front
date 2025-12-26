import { Modal } from '../../../../components/common/Modal/Modal';
import type { ModalField } from '../../../../components/common/Modal/Modal';
import { useTranslation } from '../../../../hooks/useTranslation';
import type { FamilleData } from '../../../../types/structure/evenement/familleevenement/familleEvenementTypes';

interface CreateFamilleModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
    loading?: boolean;
    famille?: FamilleData | null;
}

export const CreateFamilleModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    famille
}: CreateFamilleModalProps) => {
    const { t } = useTranslation();

    const fields: ModalField[] = [
        {
            name: 'nomFamille',
            type: 'text',
            label: 'Nom Famille',
            required: true,
            placeholder: 'Nom de la famille'
        },
        {
            name: 'plafond',
            type: 'text',
            label: 'Plafond',
            placeholder: 'Plafond'
        }
    ];

    const initialData = famille ? {
        idFamilleNature: famille.idFamilleNature,
        nomFamille: famille.nomFamille || '',
        plafond: famille.plafond || ''
    } : {
        idFamilleNature: 0,
        nomFamille: '',
        plafond: ''
    };

    const title = famille ?
        `Modifier la famille - ${famille.nomFamille}` :
        'Nouvelle famille';

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            onSubmit={onSubmit}
            loading={loading}
            title={title}
            fields={fields}
            initialData={initialData}
            mode={famille ? 'edit' : 'create'}
        />
    );
};