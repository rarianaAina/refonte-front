import { Modal } from '../../common/Modal/Modal';
import type { ModalField } from '../../common/Modal/Modal';
import type { Organisation } from '../../../types/organisation/organisationTypes';

interface CreateOrganisationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => Promise<void> | void;
    loading?: boolean;
    organisation?: Organisation | null;
}

export const CreateOrganisationModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    organisation = null
}: CreateOrganisationModalProps) => {
    // Définition des champs du formulaire
    const fields: ModalField[] = [
        {
            name: 'designation',
            type: 'text',
            label: 'Désignation',
            required: true,
            placeholder: 'Entrez la désignation de l\'organisation'
        },
        {
            name: 'intitule',
            type: 'text',
            label: 'Intitulé',
            required: true,
            placeholder: 'Entrez l\'intitulé de l\'organisation'
        }
    ];

    // Données initiales pour l'édition
    const initialData = organisation ? {
        idOrganisation: organisation.idOrganisation,
        designation: organisation.designation,
        intitule: organisation.intitule
    } : {};

    // Titre du modal selon le mode
    const title = organisation
        ? 'Modifier l\'organisation'
        : 'Nouvelle organisation';

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            onSubmit={onSubmit}
            loading={loading}
            title={title}
            fields={fields}
            initialData={initialData}
            mode={organisation ? 'edit' : 'create'}
        />
    );
};