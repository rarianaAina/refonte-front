import { DataTable } from '../../common/DataTable';
import type { Column, Action } from '../../common/DataTable';
import { useDepartement } from '../../../hooks/structure/organisation/useDepartement';
import type { Departement } from '../../../types/structure/organisation/organisationTypes';
import { useState } from 'react';
import { CreateOrganisationModal } from '../../common/Modal';
import type { CreateDepartementData } from '../../../types/structure/organisation/organisationTypes';
import type { UpdateDepartementData } from '../../../types/structure/organisation/organisationTypes';

export const DepartementManager = () => {
    const {
        departements,
        loading,
        saving,
        error,
        refreshDepartements,
        createDepartement,
        updateDepartement,
        deleteDepartement
    } = useDepartement();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingDepartement, setEditingDepartement] = useState<Departement | null>(null);

    const columns: Column<Departement>[] = [
        { key: 'code', label: 'Code' },
        { key: 'intitule', label: 'Intitulé' }
        // { key: 'flagInfosgenerales', label: 'Flag Infos Générales' },
        // { key: 'droitHS', label: 'Droit HS' },
        // { key: 'idPlageHoraire', label: 'ID Plage Horaire' },
        // { key: 'idJournee', label: 'ID Journée' },
        // { key: 'idCategorie', label: 'ID Catégorie' }
    ];

    const actions: Action<Departement>[] = [
        {
            label: 'Modifier',
            variant: 'outline',
            onClick: (departement) => handleEditDepartement(departement)
        },
        {
            label: 'Supprimer',
            variant: 'danger',
            onClick: (departement) => handleDeleteDepartement(departement.idDepartement.toString())
        }
    ];

    const handleEditDepartement = (departement: Departement) => {
        setEditingDepartement(departement);
        setIsModalOpen(true);
    };

    const handleDeleteDepartement = async (id: string) => {
        if (window.confirm('Supprimer ce département ?')) {
            await deleteDepartement(id);
        }
    };

    const handleCreateDepartement = () => {
        setEditingDepartement(null);
        setIsModalOpen(true);
    };

    // const handleSubmitDepartement = async (formData: any) => {
    //     const departementData: CreateDepartementData = {
    //         idDepartement: formData.idDepartement,
    //         code: formData.code,
    //         intitule: formData.intitule,
    //         flagInfosgenerales: formData.flagInfosgenerales || 1,
    //         idPlageHoraire: parseInt(formData.plageHoraire),
    //         idJournee: parseInt(formData.journee),
    //         droitHS: formData.droitHS ? 'OUI' : 'NON',
    //         idRegle: parseInt(formData.regle),
    //         idGroupAbs: parseInt(formData.groupeEvenement),
    //     };

    //     let success: boolean;

    // if (editingDepartement) {
    //     // POUR LA MODIFICATION : inclure l'idDepartement
    //     const departementData: CreateDepartementData = {
    //         ...baseData,
    //         idDepartement: editingDepartement.idDepartement // Important pour la modification
    //     };
    //     success = await updateDepartement(editingDepartement.idDepartement, departementData);
    // } else {
    //         success = await createDepartement(departementData);
    //     }

    //     if (success) {
    //         setIsModalOpen(false);
    //         setEditingDepartement(null);
    //         await refreshDepartements();
    //     }
    // };

    const handleSubmitDepartement = async (formData: any) => {
        // Préparer les données communes
        const baseData = {
            code: formData.code,
            intitule: formData.intitule,
            flagInfosgenerales: formData.flagInfosgenerales || 1,
            idPlageHoraire: parseInt(formData.plageHoraire),
            idJournee: parseInt(formData.journee),
            droitHS: formData.droitHS ? 'OUI' : 'NON',
            idRegle: parseInt(formData.regle),
            idGroupAbs: parseInt(formData.groupeEvenement),
        };

        let success: boolean;

        if (editingDepartement) {
            // POUR LA MODIFICATION : Utiliser UpdateDepartementData
            const departementData: UpdateDepartementData = {
                ...baseData,
                idDepartement: editingDepartement.idDepartement // Obligatoire pour UpdateDepartementData
            };
            success = await updateDepartement(editingDepartement.idDepartement, departementData);
        } else {
            // POUR LA CRÉATION : Utiliser CreateDepartementData sans idDepartement
            success = await createDepartement(baseData);
        }

        if (success) {
            setIsModalOpen(false);
            setEditingDepartement(null);
            await refreshDepartements();
        }
    };
    return (
        <>
            <DataTable
                title="Gestion des départements"
                data={departements}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={saving}
                error={error}
                onRefresh={refreshDepartements}
                onCreateNew={handleCreateDepartement}
                createButtonLabel="Nouveau département"
            />

            <CreateOrganisationModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingDepartement(null);
                }}
                onSubmit={handleSubmitDepartement}
                designation="Département"
                loading={saving}
                departement={editingDepartement}
            />
        </>
    );
};