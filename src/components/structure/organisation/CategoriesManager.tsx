import { DataTable } from '../../common/DataTable';
import type { Column, Action } from '../../common/DataTable';
import { useCategorie } from '../../../hooks/structure/organisation/useCategorie';
import type { Categorie, CreateCategorieData } from '../../../types/structure/organisation/organisationTypes';
import { useState } from 'react';
import { CreateOrganisationModal } from '../../common/Modal';

export const CategoriesManager = () => {
    const {
        categories,
        loading,
        saving,
        error,
        refreshCategories,
        createCategorie,
        deleteCategorie
    } = useCategorie();

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const columns: Column<Categorie>[] = [
        { key: 'code', label: 'Code' },
        { key: 'intitule', label: 'Intitulé' },
        { key: 'flagInfosgenerales', label: 'Flag Infos Générales' },
        { key: 'droitHS', label: 'Droit HS' },
        { key: 'idPlageHoraire', label: 'ID Plage Horaire' },
        { key: 'idJournee', label: 'ID Journée' }
    ];

    const actions: Action<Categorie>[] = [
        {
            label: 'Modifier',
            variant: 'outline',
            onClick: (categorie) => handleEditCategorie(categorie)
        },
        {
            label: 'Supprimer',
            variant: 'danger',
            onClick: (categorie) => handleDeleteCategorie(categorie.idCategorie.toString())
        }
    ];

    const handleEditCategorie = (categorie: Categorie) => {
        console.log('Modifier:', categorie);
        // Ouvrir un modal d'édition
    };

    const handleDeleteCategorie = async (id: string) => {
        if (window.confirm('Supprimer cette catégorie ?')) {
            await deleteCategorie(id);
        }
    };

    const handleCreateCategorie = () => {
        setIsCreateModalOpen(true);
    };

    const handleSubmitCreateCategorie = async (formData: any) => {
        const categorieData: CreateCategorieData = {
            code: formData.code,
            intitule: formData.intitule,
            flagInfosgenerales: 1, // Valeur par défaut
            idPlageHoraire: parseInt(formData.plageHoraire),
            idJournee: parseInt(formData.journee),
            droitHS: formData.droitHS ? 'OUI' : 'NON',
            idRegle: parseInt(formData.regle),
            idGroupAbs: formData.groupeEvenement
        };

        const success = await createCategorie(categorieData);
        if (success) {
            setIsCreateModalOpen(false);
        }
    };

    return (
        <>
            <DataTable
                title="Gestion des catégories"
                data={categories}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={saving}
                error={error}
                onRefresh={refreshCategories}
                onCreateNew={handleCreateCategorie}
                createButtonLabel="Nouvelle catégorie"
            />

            <CreateOrganisationModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onSubmit={handleSubmitCreateCategorie}
                designation="Catégorie"
                loading={saving}
            />
        </>
    );
};