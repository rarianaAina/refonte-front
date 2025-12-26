import type { SidebarSection } from '../types/sidebar/sidebarTypes';

export const sidebarSections: SidebarSection[] = [
  {
    id: 'parameters',
    titleKey: 'sidebar.parameters',
    menuItems: [
      { id: 'etablissement', labelKey: 'sidebar.etablissement' },
      { id: 'exercice', labelKey: 'sidebar.exercice' },
      { id: 'campagne', labelKey: 'sidebar.campagne' },
      { id: 'general', labelKey: 'sidebar.generalParameters' },
      { id: 'work-period', labelKey: 'sidebar.workPeriodChange' },
      { id: 'pointeuse', labelKey: 'sidebar.pointeuse' },
      { id: 'organisation', labelKey: 'sidebar.organisation' },
      { id: 'graph', labelKey: 'sidebar.graphParameter' },
    ]
  },
  {
    id: 'structure',
    titleKey: 'sidebar.structure',
    menuItems: [
      {
        id: 'organisationstructure',
        labelKey: 'sidebar.organisation',
        hasDynamicSubItems: true
      },
      { id: 'validation', labelKey: 'sidebar.SousMenu1ProcessusValidation', hasDynamicSubItems: true },
      { id: 'delegation', labelKey: 'sidebar.delegation' },
      { id: 'plagehoraire', labelKey: 'sidebar.plagehoraire' },
      { id: 'journeecalendrier', labelKey: 'sidebar.journeecalendrier' },
      { id: 'population', labelKey: 'sidebar.population' },
      { id: 'typedesemaine', labelKey: 'sidebar.typedesemaine' },
      { id: 'evenement', labelKey: 'sidebar.evenement', hasDynamicSubItems: true },
      { id: 'variable', labelKey: 'sidebar.variable' },
      { id: 'modelefeuilleactivite', labelKey: 'sidebar.modelefeuilleactivite' },
      { id: 'joursferies', labelKey: 'sidebar.joursferies' },
      { id: 'salarie', labelKey: 'sidebar.salarie' },
      { id: 'sanctions', labelKey: 'sidebar.sanctions' },
      { id: 'roles', labelKey: 'sidebar.roles' },
      { id: 'reglecalculevenement', labelKey: 'sidebar.reglecalculevenement' },
      { id: 'initialisationsolde', labelKey: 'sidebar.initialisationsolde' },
    ]
  },
  {
    id: 'traitement',
    titleKey: 'sidebar.traitement',
    menuItems: [
      { id: 'ouverture', labelKey: 'sidebar.ouverture' },
      { id: 'activite', labelKey: 'sidebar.activite' },
      { id: 'planning', labelKey: 'sidebar.planning' },
      { id: 'periodeencours', labelKey: 'sidebar.periodeencours' },
      { id: 'pointage', labelKey: 'sidebar.pointage' },
      { id: 'feuilleactivite', labelKey: 'sidebar.feuilleactivite' },
      { id: 'liaisonexterne', labelKey: 'sidebar.liaisonexterne' },
      { id: 'paie', labelKey: 'sidebar.paie' },
      { id: 'cloture', labelKey: 'sidebar.cloture' },
    ]
  },

  {
    id: 'edition',
    titleKey: 'sidebar.edition',
    menuItems: [
      { id: 'export', labelKey: 'sidebar.export' },
      { id: 'exportcdc', labelKey: 'sidebar.exportcdc' },

    ]
  },
  {
    id: 'administration',
    titleKey: 'sidebar.administration',
    menuItems: [
      { id: 'gestionutilisateurs', labelKey: 'sidebar.gestionutilisateurs' },
      { id: 'gestionprofils', labelKey: 'sidebar.gestionprofils' },
      { id: 'reinitialisation', labelKey: 'sidebar.reinitialisation' },
      { id: 'dua', labelKey: 'sidebar.dua' },
      { id: 'configurationbase', labelKey: 'sidebar.configurationbase' },
    ]
  },
  // {
  //   id: 'gestionoutils',
  //   titleKey: 'sidebar.gestionoutils',
  //   menuItems: [
  //     { id: 'articles', labelKey: 'sidebar.articles' },
  //     { id: 'emprunts', labelKey: 'sidebar.emprunts' },
  //     { id: 'parametrages', labelKey: 'sidebar.parametrages' },
  //   ]
  // },

];
