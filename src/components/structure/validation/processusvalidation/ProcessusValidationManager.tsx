import { useState, useEffect } from 'react';
import { DataTable } from '../../../common/DataTable';
import type { Column, Action } from '../../../common/DataTable';
import { useProcessusValidation } from '../../../../hooks/structure/validation/processusvalidation/useProcessusValidation';
import type { ProcessusValidation } from '../../../../types/structure/validation/processusvalidation/processusValidationTypes';
import { useTranslation } from '../../../../hooks/useTranslation';
import { CreateProcessusModal } from './CreateProcessusModal';
import { Button } from '../../../parametres/common/Button';
import { useEtapesValidation } from '../../../../hooks/structure/validation/etapevalidation/useEtapeValidation';
import { useNatureEvenement } from '../../../../hooks/structure/evenement/natureevenement/useNatureEvenement';

export const ProcessusValidationManager = () => {
    const {
        processusValidation,
        loading,
        error,
        deleteProcessusValidation,
        refreshProcessusValidation,
        createProcessusValidation,
        updateProcessusValidation
    } = useProcessusValidation();

    const { etapesValidation, loading: etapesLoading } = useEtapesValidation();
    const { natures, loading: natureCongesLoading } = useNatureEvenement();

    const { t } = useTranslation();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [editingProcessus, setEditingProcessus] = useState<ProcessusValidation | null>(null);
    const [selectedProcessus, setSelectedProcessus] = useState<ProcessusValidation | null>(null);

    // Créer des données adaptées pour DataTable
    const tableData = processusValidation.map(processus => ({
        id: processus.idProcessus,
        name: processus.nomProc || 'Non spécifié',
        population: processus.idPopulation,
        departement: processus.idDepartement,
        structure: processus.structure,
        // Conserver l'objet original pour les actions
        original: processus
    }));

    // Si DataTable passe seulement la valeur, utilisez des colonnes simples
    const columns: Column<any>[] = [
        {
            key: 'name',
            label: 'Nom du Processus'
        },
        {
            key: 'type',
            label: 'Type',
            render: (value, row) => {
                // row devrait être l'objet complet si DataTable le supporte
                if (row) {
                    const population = row.population;
                    const departement = row.departement;

                    if (population && population > 0) return 'Population';
                    if (departement && departement > 0) return 'Département';
                    return 'Non spécifié';
                }
                // Si seulement la valeur est passée, on ne peut pas déterminer
                return 'N/A';
            }
        }
    ];

    // AJOUT: Actions pour les boutons Modifier et Supprimer comme dans votre exemple
    const actions: Action<any>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (row) => {
                if (row?.original) {
                    setEditingProcessus(row.original);
                }
            }
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (row) => {
                if (row?.original) {
                    handleDelete(row.original.idProcessus);
                }
            }
        }
    ];

    // Version alternative si DataTable ne supporte pas le paramètre row
    const columnsSimple: Column<any>[] = [
        {
            key: 'name',
            label: 'Nom du Processus'
        },
        {
            key: 'type',
            label: 'Type',
            render: (value, row) => {
                // Essayez de déterminer le type à partir des données disponibles
                if (row) {
                    // row devrait être l'objet complet
                    return getValidationTypeFromRow(row);
                }
                // Sinon, essayez de deviner à partir de la valeur
                return getValidationTypeFromValue(value);
            }
        }
    ];

    // Fonctions utilitaires
    const getValidationTypeFromRow = (row: any): string => {
        if (row.population && row.population > 0) return 'Population';
        if (row.departement && row.departement > 0) return 'Département';
        return 'Non spécifié';
    };

    const getValidationTypeFromValue = (value: any): string => {
        // Cette fonction est limitée car on n'a pas accès aux données complètes
        return 'N/A';
    };

    const handleDelete = async (id: number) => {
        if (window.confirm(t.common.confirmDelete)) {
            await deleteProcessusValidation(id);
            await refreshProcessusValidation();
        }
    };

    const handleCreateNew = () => {
        setEditingProcessus(null);
        setIsCreateModalOpen(true);
    };

    const handleSubmitProcessus = async (formData: any) => {
        try {
            let success: boolean;
            if (editingProcessus) {
                success = await updateProcessusValidation(editingProcessus.idProcessus, formData);
            } else {
                success = await createProcessusValidation(formData);
            }

            if (success) {
                setIsCreateModalOpen(false);
                setEditingProcessus(null);
                await refreshProcessusValidation();
            }
        } catch (error) {
            console.error('Erreur opération processus de validation:', error);
        }
    };

    // Debug
    useEffect(() => {
        console.log('=== ProcessusValidationManager ===');
        console.log('Nombre de processus:', processusValidation.length);
        console.log('Table data préparée:', tableData);
        if (tableData.length > 0) {
            console.log('Premier élément tableData:', tableData[0]);
        }
    }, [processusValidation]);

    return (
        <div className="processus-validation-manager">
            <div className="content-header">
                <h3 style={{ color: "black" }}>Processus de Validation</h3>
                {/* <Button
                    variant="primary"
                    onClick={handleCreateNew}
                    disabled={loading}
                >
                    Nouveau processus
                </Button> */}
            </div>

            {loading ? (
                <div className="loading-state">
                    Chargement des processus...
                </div>
            ) : error ? (
                <div className="error-state">
                    <p>Erreur: {error}</p>
                    <Button variant="outline" onClick={refreshProcessusValidation}>
                        Réessayer
                    </Button>
                </div>
            ) : tableData.length === 0 ? (
                <div className="empty-state">
                    <p>Aucun processus de validation trouvé.</p>
                    <Button
                        variant="outline"
                        onClick={refreshProcessusValidation}
                    >
                        Rafraîchir
                    </Button>
                </div>
            ) : (
                <DataTable
                    title={`Liste des processus (${tableData.length})`}
                    data={tableData}
                    columns={columnsSimple}
                    actions={actions} // AJOUT: Passe les actions au DataTable
                    loading={loading}
                    saving={false}
                    error={error}
                    onRefresh={refreshProcessusValidation}
                    onCreateNew={handleCreateNew}
                    createButtonLabel="Nouveau processus"
                    showEntriesSelector={true}
                    showPagination={true}
                />
            )}

            {/* Modal de création/édition */}
            <CreateProcessusModal
                isOpen={isCreateModalOpen || !!editingProcessus}
                onClose={() => {
                    setIsCreateModalOpen(false);
                    setEditingProcessus(null);
                }}
                onSubmit={handleSubmitProcessus}
                processus={editingProcessus}
                etapes={etapesValidation}
                natureConges={natures}
                etapesLoading={etapesLoading}
                natureCongesLoading={natureCongesLoading}
            />
        </div>
    );
};