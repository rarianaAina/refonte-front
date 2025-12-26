import type { MenuItem } from '../../types/sidebar/sidebarTypes';
import { organisationService } from '../../services/organisation/organisationService';

export const sidebarService = {
    // async loadOrganisationSubItems(): Promise<MenuItem[]> {
    //     try {
    //         // Récupérer les organisations depuis l'API
    //         const organisations = await organisationService.getOrganisations();

    //         // Transformer les organisations en MenuItem pour la sidebar
    //         return organisations.map(org => ({
    //             id: `org-${org.idOrganisation}`, // Préfixe pour éviter les conflits d'ID
    //             labelKey: org.designation, // Utilisez directement le nom ou créez des clés de traduction
    //             // Si vous voulez utiliser des clés de traduction, vous pourriez faire :
    //             // labelKey: `organisation.${org.code}` 
    //         }));
    //     } catch (error) {
    //         console.error('Erreur lors du chargement des organisations:', error);
    //         // En cas d'erreur, retourner un tableau vide ou des éléments par défaut
    //         return [
    //             { id: 'org-error', labelKey: 'sidebar.erreurChargement' }
    //         ];
    //     }
    // },

    async loadOrganisationSubItems(): Promise<MenuItem[]> {
        try {
            const organisations = await organisationService.getOrganisations();

            const fixedIds = ['departement', 'services', 'unites', 'categories'];

            const result = organisations
                .slice(0, 4)
                .map((org, index) => ({
                    id: fixedIds[index],
                    labelKey: org.intitule || org.designation || fixedIds[index] // Fallback
                }));

            return result;

        } catch (error) {
            console.error('Erreur:', error);
            return [];
        }
    },
    async loadPopulationSubItems(): Promise<MenuItem[]> {
        // Pour l'instant, retourner des données mockées
        // Vous pourrez remplacer par un appel API réel plus tard
        return [
            { id: 'employes', labelKey: 'sidebar.employes' },
            { id: 'groupes', labelKey: 'sidebar.groupes' },
            { id: 'equipes', labelKey: 'sidebar.equipes' },
        ];
    },

    // async loadOrganisationSubItems(): Promise<MenuItem[]> {
    //     // Pour l'instant, retourner des données mockées
    //     // Vous pourrez remplacer par un appel API réel plus tard
    //     return [
    //         { id: 'departement', labelKey: 'sidebar.departement' },
    //         { id: 'services', labelKey: 'sidebar.services' },
    //         { id: 'unites', labelKey: 'sidebar.unites' },
    //         { id: 'categories', labelKey: 'sidebar.categories' },
    //     ];
    // },

    async loadValidationSubItems(): Promise<MenuItem[]> {
        return [
            { id: 'etapesValidation', labelKey: 'sidebar.etapesValidation' },
            { id: 'processusValidation', labelKey: 'sidebar.processusValidation' },

            { id: 'contenusEmail', labelKey: 'sidebar.contenusEmail' },
        ];
    },
    async loadEvenementSubItems(): Promise<MenuItem[]> {
        return [
            { id: 'natureEvenement', labelKey: 'sidebar.sousMenu1NatureEvenement' },
            { id: 'groupeEvenement', labelKey: 'sidebar.sousMenu2GroupeEvenement' },
            { id: 'familleEvenement', labelKey: 'sidebar.sousMenu3FamilleEvenement' },
        ];
    },

    async loadDynamicSubItems(parentId: string): Promise<MenuItem[]> {
        switch (parentId) {
            case 'organisationstructure':
                return this.loadOrganisationSubItems();
            case 'population':
                return this.loadPopulationSubItems();
            case 'validation':
                return this.loadValidationSubItems();
            case 'evenement':
                return this.loadEvenementSubItems();
            default:
                console.warn(`Aucun handler défini pour les sous-items de: ${parentId}`);
                return [];
        }
    }
};