import { DataTable } from '../../common/DataTable';
import type { Column, Action } from '../../common/DataTable';
import { useService } from '../../../hooks/structure/organisation/useServices';
import type { Service } from '../../../types/structure/organisation/organisationTypes';

export const ServiceManager = () => {
    const {
        services,
        loading,
        saving,
        error,
        refreshServices,
        deleteService
    } = useService();

    const columns: Column<Service>[] = [
        { key: 'code', label: 'Code' },
        { key: 'intitule', label: 'Intitulé' },
        { key: 'flagInfosgenerales', label: 'Flag Infos Générales' },
        { key: 'droitHS', label: 'Droit HS' },
        { key: 'idPlageHoraire', label: 'ID Plage Horaire' },
        { key: 'idJournee', label: 'ID Journée' }
    ];

    const actions: Action<Service>[] = [
        {
            label: 'Modifier',
            variant: 'outline',
            onClick: (service) => handleEditService(service)
        },
        {
            label: 'Supprimer',
            variant: 'danger',
            onClick: (service) => handleDeleteService(service.idService.toString())
        }
    ];

    const handleEditService = (service: Service) => {
        console.log('Modifier:', service);
        // Ouvrir un modal, naviguer vers édition, etc.
    };

    const handleDeleteService = async (id: string) => {
        if (window.confirm('Supprimer ce service ?')) {
            await deleteService(id);
        }
    };

    const handleCreateService = () => {
        console.log('Créer nouveau service');
        // Ouvrir formulaire de création
    };

    return (
        <DataTable
            title="Gestion des services"
            data={services}
            columns={columns}
            actions={actions}
            loading={loading}
            saving={saving}
            error={error}
            onRefresh={refreshServices}
            onCreateNew={handleCreateService}
            createButtonLabel="Nouveau service"
        />
    );
};