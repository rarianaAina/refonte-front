// components/structure/population/PopulationManager.tsx
import { DataTable } from '../../common/DataTable';
import type { Column, Action } from '../../common/DataTable';
import { usePopulations } from '../../../hooks/structure/population/usePopulation';
import type { Population, CreatePopulationData } from '../../../types/structure/population/populationTypes';
import { useState } from 'react';
import { CreatePopulationModal } from './CreatePopulationModal';

export const PopulationManager = () => {
    const {
        populations,
        loading,
        saving,
        error,
        refreshPopulations,
        createPopulation,
        updatePopulation,
        deletePopulation
    } = usePopulations();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPopulation, setEditingPopulation] = useState<Population | null>(null);

    const columns: Column<Population>[] = [
        { key: 'code', label: 'Code' },
        { key: 'intitule', label: 'Intitulé' },
        { key: 'droitHS', label: 'Droit HS' }
    ];

    const actions: Action<Population>[] = [
        {
            label: 'Modifier',
            variant: 'outline',
            onClick: (population) => handleEditPopulation(population)
        },
        {
            label: 'Supprimer',
            variant: 'danger',
            onClick: (population) => handleDeletePopulation(population.idPopulation)
        }
    ];

    const handleEditPopulation = (population: Population) => {
        setEditingPopulation(population);
        setIsModalOpen(true);
    };

    const handleDeletePopulation = async (id: number) => {
        if (window.confirm('Supprimer cette population ?')) {
            await deletePopulation(id.toString());
        }
    };

    const handleCreatePopulation = () => {
        setEditingPopulation(null);
        setIsModalOpen(true);
    };

    const handleSubmitPopulation = async (populationData: CreatePopulationData) => {
        let success: boolean;

        if (editingPopulation) {
            success = await updatePopulation(editingPopulation.idPopulation, populationData);
            console.log(populationData);
        } else {
            success = await createPopulation(populationData);
        }

        if (success) {
            setIsModalOpen(false);
            setEditingPopulation(null);
            await refreshPopulations();
        }
    };

    return (
        <>
            <DataTable
                title="Gestion des populations"
                data={populations}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={saving}
                error={error}
                onRefresh={refreshPopulations}
                onCreateNew={handleCreatePopulation}
                createButtonLabel="Nouvelle population"
            />

            <CreatePopulationModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingPopulation(null);
                }}
                onSubmit={handleSubmitPopulation}
                loading={saving}
                population={editingPopulation}
            />
        </>
    );
};