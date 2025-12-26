import { DataTable } from '../../common/DataTable';
import type { Column, Action } from '../../common/DataTable';
import { useUnite } from '../../../hooks/structure/organisation/useUnites';
import type { Unite } from '../../../types/structure/organisation/organisationTypes';

export const UniteManager = () => {
    const {
        unites,
        loading,
        saving,
        error,
        refreshUnites,
        deleteUnite
    } = useUnite();

    const columns: Column<Unite>[] = [
        { key: 'code', label: 'Code' },
        { key: 'intitule', label: 'Intitulé' },
        { key: 'flagInfosgenerales', label: 'Flag Infos Générales' },
        { key: 'droitHS', label: 'Droit HS' },
        { key: 'idPlageHoraire', label: 'ID Plage Horaire' },
        { key: 'idJournee', label: 'ID Journée' }
    ];

    const actions: Action<Unite>[] = [
        {
            label: 'Modifier',
            variant: 'outline',
            onClick: (unite) => handleEditUnite(unite)
        },
        {
            label: 'Supprimer',
            variant: 'danger',
            onClick: (unite) => handleDeleteUnite(unite.idUnite.toString())
        }
    ];

    const handleEditUnite = (unite: Unite) => {
        console.log('Modifier:', unite);
        // Ouvrir un modal, naviguer vers édition, etc.
    };

    const handleDeleteUnite = async (id: string) => {
        if (window.confirm('Supprimer cette unité ?')) {
            await deleteUnite(id);
        }
    };

    const handleCreateUnite = () => {
        console.log('Créer nouvelle unité');
        // Ouvrir formulaire de création
    };

    return (
        <DataTable
            title="Gestion des unités"
            data={unites}
            columns={columns}
            actions={actions}
            loading={loading}
            saving={saving}
            error={error}
            onRefresh={refreshUnites}
            onCreateNew={handleCreateUnite}
            createButtonLabel="Nouvelle unité"
        />
    );
};