import { useState } from 'react';
import { DataTable } from '../../../common/DataTable';
import type { Column, Action } from '../../../common/DataTable';
import { useEtapesValidation } from '../../../../hooks/structure/validation/etapevalidation/useEtapeValidation';
import type { EtapeValidation } from '../../../../types/structure/validation/etapevalidation/etapeValidationTypes';
import { useTranslation } from '../../../../hooks/useTranslation';
import { CreateEtapeValidationModal } from './CreateEtapeValidationModal';
import { useSalaries } from '../../../../hooks/structure/salarie/useSalarie';


export const EtapeValidationManager = () => {
    const {
        etapesValidation,
        loading,
        error,
        deleteEtapeValidation,
        refreshEtapesValidation,
        createEtapeValidation,
        updateEtapeValidation
    } = useEtapesValidation();

    const { salaries, loading: salariesLoading } = useSalaries();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEtape, setEditingEtape] = useState<EtapeValidation | null>(null);
    const [creating, setCreating] = useState(false);

    // Fonction pour trouver les informations du valideur avec debug
    const getValideurInfo = (idSalarieValideur: number) => {
        console.log('=== RECHERCHE VALIDEUR ===');
        console.log('ID recherché:', idSalarieValideur);
        console.log('Type:', typeof idSalarieValideur);
        console.log('Salariés disponibles:', salaries);

        const salarie = salaries.find(s => s.idSalarie === idSalarieValideur);

        console.log('Salarié trouvé:', salarie);
        console.log('=== FIN RECHERCHE ===');

        if (salarie) {
            return {
                matricule: salarie.matriculeSalarie,
                nomComplet: `${salarie.nom} ${salarie.prenom}`
            };
        }
        return {
            matricule: 'N/A',
            nomComplet: `Valideur ID: ${idSalarieValideur} non trouvé`
        };
    };

    // Colonnes du tableau avec debug
    const columns: Column<EtapeValidation>[] = [
        {
            key: 'nomEtape',
            label: 'Nom Étape'
        },
        {
            key: 'idSalarieValideur',
            label: 'Matricule',
            render: (etape) => {
                console.log('=== RENDER COLONNE ===');
                console.log('Étape complète:', etape);
                console.log('idSalarieValideur:', etape.idSalarieValideur);
                console.log('Toutes les clés:', Object.keys(etape));

                // Essayez d'accéder à la propriété de différentes manières
                const idValideur = etape.idSalarieValideur;
                console.log('ID Valideur final:', idValideur);

                const valideurInfo = getValideurInfo(idValideur);
                console.log('Info valideur:', valideurInfo);
                console.log('=== FIN RENDER ===');

                return (
                    <span>
                        {valideurInfo.matricule} - {valideurInfo.nomComplet}
                    </span>
                );
            }
        }
    ];

    // ... le reste du code reste identique
    const actions: Action<EtapeValidation>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (etape) => handleEdit(etape)
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (etape) => handleDelete(etape.idEtape)
        }
    ];

    const handleDelete = async (id: number) => {
        if (window.confirm(t.common.confirmDelete)) {
            await deleteEtapeValidation(id);
        }
    };

    const handleEdit = (etape: EtapeValidation) => {
        setEditingEtape(etape);
        setIsModalOpen(true);
    };

    const handleCreateNew = () => {
        setEditingEtape(null);
        setIsModalOpen(true);
    };

    const handleSubmitEtape = async (formData: any) => {
        setCreating(true);
        try {
            let success: boolean;
            if (editingEtape) {
                success = await updateEtapeValidation(editingEtape.idEtape, formData);
            } else {
                success = await createEtapeValidation(formData);
            }

            if (success) {
                setIsModalOpen(false);
                setEditingEtape(null);
                await refreshEtapesValidation();
            }
        } catch (error) {
            console.error('Erreur opération étape de validation:', error);
        } finally {
            setCreating(false);
        }
    };

    const isLoading = loading || salariesLoading;

    return (
        <div className="etape-validation-manager">
            <div className="content-header">
                <h3 style={{ color: "black" }}>Étapes de Validation</h3>
            </div>

            <DataTable
                title=""
                data={etapesValidation}
                columns={columns}
                actions={actions}
                loading={isLoading}
                saving={false}
                error={error}
                onRefresh={refreshEtapesValidation}
                onCreateNew={handleCreateNew}
                createButtonLabel="Nouvelle étape"
                showEntriesSelector={true}
                showPagination={true}
            />

            <CreateEtapeValidationModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingEtape(null);
                }}
                onSubmit={handleSubmitEtape}
                loading={creating}
                etape={editingEtape}
            />
        </div>
    );
};