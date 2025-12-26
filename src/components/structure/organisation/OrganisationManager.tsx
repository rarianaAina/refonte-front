// import { useState, useMemo, useEffect } from 'react';
// import { DataTable } from '../../common/DataTable';
// import type { Column, Action } from '../../common/DataTable';
// import { useOrganisations } from '../../../hooks/organisation/useOrganisations';
// import type { Organisation } from '../../../types/organisation/organisationTypes';
// import { useTranslation } from '../../../hooks/useTranslation';
// import { CreateOrganisationModal } from '../../common/Modal';

// interface OrganisationManagerProps {
//     activeSubItem?: string | null;
// }

// export const OrganisationManager = ({ activeSubItem }: OrganisationManagerProps) => {
//     const {
//         organisations,
//         loading,
//         error,
//         deleteOrganisation,
//         refreshOrganisations,
//         createOrganisation
//     } = useOrganisations();

//     const { t } = useTranslation();
//     const [selectedOrganisationType, setSelectedOrganisationType] = useState<string | null>(null);
//     const [isModalOpen, setIsModalOpen] = useState(false);
//     const [creating, setCreating] = useState(false);

//     // Extraire tous les types d'organisation uniques (A, B, C, etc.)
//     const organisationTypes = useMemo(() => {
//         const uniqueTypes = [...new Set(organisations.map(org => org.designation))];
//         return uniqueTypes.sort();
//     }, [organisations]);

//     // Filtrer les organisations par type sélectionné
//     const filteredOrganisations = useMemo(() => {
//         if (!selectedOrganisationType) return [];
//         return organisations.filter(org => org.designation === selectedOrganisationType);
//     }, [organisations, selectedOrganisationType]);

//     // Synchroniser avec le sous-item actif
//     useEffect(() => {
//         if (activeSubItem) {
//             // activeSubItem contient le type d'organisation (ex: "org-A")
//             const organisationType = activeSubItem.replace('org-', '');
//             setSelectedOrganisationType(organisationType);
//         } else if (organisationTypes.length > 0 && !selectedOrganisationType) {
//             setSelectedOrganisationType(organisationTypes[0]);
//         }
//     }, [activeSubItem, organisationTypes, selectedOrganisationType]);

//     // Colonnes du tableau (CODE et INTITULE)
//     const columns: Column<Organisation>[] = [
//         {
//             key: 'idOrganisation',
//             label: 'Code'
//         },
//         {
//             key: 'intitule',
//             label: 'Intitulé'
//         }
//     ];

//     // Actions pour chaque ligne
//     const actions: Action<Organisation>[] = [
//         {
//             label: t.common.edit,
//             variant: 'outline',
//             onClick: (organisation) => handleEdit(organisation)
//         },
//         {
//             label: t.common.delete,
//             variant: 'danger',
//             onClick: (organisation) => handleDelete(organisation.idOrganisation)
//         }
//     ];

//     const handleDelete = async (id: number) => {
//         if (window.confirm(t.common.confirmDelete)) {
//             await deleteOrganisation(id);
//         }
//     };

//     const handleEdit = (organisation: Organisation) => {
//         console.log('Éditer:', organisation);
//     };

//     const handleCreateNew = () => {
//         if (!selectedOrganisationType) return;
//         setIsModalOpen(true);
//     };

//     const handleSubmitCreate = async (formData: any) => {
//         setCreating(true);
//         try {
//             // Ajouter le type d'organisation sélectionné aux données
//             const dataWithType = {
//                 ...formData,
//                 designation: selectedOrganisationType
//             };

//             const success = await createOrganisation(dataWithType);
//             if (success) {
//                 setIsModalOpen(false);
//                 await refreshOrganisations();
//             }
//         } catch (error) {
//             console.error('Erreur création:', error);
//         } finally {
//             setCreating(false);
//         }
//     };

//     return (
//         <div className="organisation-manager">
//             {/* Navigation entre les types d'organisation A, B, C, etc. */}
//             {/* <div className="org-types-navigation">
//                 <h2>Types d'organisation</h2>
//                 <div className="org-types-buttons">
//                     {organisationTypes.map(type => (
//                         <button
//                             key={type}
//                             className={`org-type-btn ${selectedOrganisationType === type ? 'active' : ''}`}
//                             onClick={() => setSelectedOrganisationType(type)}
//                         >
//                             {type}
//                         </button>
//                     ))}
//                 </div>
//             </div> */}

//             {/* Tableau pour le type d'organisation sélectionné */}
//             {selectedOrganisationType && (
//                 <div className="org-type-content">
//                     <h3>Liste des éléments - {selectedOrganisationType}</h3>
//                     <DataTable
//                         title=""
//                         data={filteredOrganisations}
//                         columns={columns}
//                         actions={actions}
//                         loading={loading}
//                         saving={false}
//                         error={error}
//                         onRefresh={refreshOrganisations}
//                         onCreateNew={handleCreateNew}
//                         createButtonLabel={`Nouvel élément ${selectedOrganisationType}`}
//                         showEntriesSelector={true}
//                         showPagination={true}
//                     />
//                 </div>
//             )}

//             {!selectedOrganisationType && organisationTypes.length === 0 && !loading && (
//                 <div className="no-organisations">
//                     <p>{t.organisation.noOrganisations}</p>
//                 </div>
//             )}

//             {/* Modal de création */}
//             {selectedOrganisationType && (
//                 <CreateOrganisationModal
//                     isOpen={isModalOpen}
//                     onClose={() => setIsModalOpen(false)}
//                     onSubmit={handleSubmitCreate}
//                     designation={selectedOrganisationType}
//                     loading={creating}
//                 />
//             )}
//         </div>
//     );
// };

import React from 'react';

import { DepartementManager } from './DepartementManager';
import { ServiceManager } from './ServicesManager';
import { UniteManager } from './UnitesManager';
import { CategoriesManager } from './CategoriesManager';


interface OrganisationManagerProps {
    activeSubItem?: string | null;
}

export const OrganisationManager = ({ activeSubItem }: OrganisationManagerProps) => {
    switch (activeSubItem) {

        case 'departement':
            return <DepartementManager />;
        case 'services':
            return <ServiceManager />;
        case 'unites':
            return <UniteManager />;
        case 'categories':
            return <CategoriesManager />;

        default:
            return (
                <div className="content-container">
                    <h1>Gestion des Événements</h1>
                    <p>Sélectionnez une catégorie dans le menu de gauche.</p>
                </div>
            );
    }
};