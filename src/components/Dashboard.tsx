import { useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { EtablissementForm } from '../components/parametres/etablissement/EtablissementForm';
import { ExerciceList } from '../components/parametres/exercice/ExerciceList';
import { Campagne } from '../components/parametres/campagne/Campagne';
import { Parametres } from '../components/parametres/paramgen/Parametres';
import { useTranslation } from '../hooks/useTranslation';
import { getNestedProperty } from '../utils/translationHelper';
import { sidebarSections } from '../data/menuItems';
import { OrganisationManagerParametre } from './parametres/organisation/OrganisationManager';
import { PointeuseList } from '../components/parametres/pointeuse/PointeuseList';
import { ChangerPeriode } from '../components/parametres/periodetravail/ChangerPeriode';
import { OrganisationManager } from '../components/structure/organisation/OrganisationManager';
import { JourneeCalendrierManager } from '../components/structure/journeecalendrier/JourneeCalendrierManager';
import { PlageHoraireManager } from './structure/plagehoraire/PlageHoraireManager';
import { TypeSemaineManager } from './structure/typesemaine/TypeSemaineManager';

import { EvenementManager } from './structure/evenement/EvenementManager';
import { SalarieManager } from './structure/salarie/SalarieManager';
import { FeuilleActiviteManager } from './structure/feuilleactivite/FeuilleActiviteManager';
import { PopulationManager } from './structure/population/PopulationManager';
import { ValidationManager } from './structure/validation/ValidationManager';
import { DelegationManager } from './structure/delegation/DelegationManager';
import { JourFerieManager } from './structure/jourferie/JourFerieManager';
import { SanctionManager } from './structure/sanction/SanctionManager';
import { RolesManager } from './structure/roles/RolesManager';
import { ActiviteManager } from './structure/initialisationsolde/InitialisationSoldeManager';
import { OuverturePeriodeManager } from './traitement/ouverture/OuverturePeriodeManager';

export const Dashboard = () => {
  const { t } = useTranslation();
  const [activeSection, setActiveSection] = useState('etablissement');
  const [activeSubItem, setActiveSubItem] = useState<string | null>(null);
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);

  const getActiveMenuLabel = () => {
    for (const section of sidebarSections) {
      const activeMenu = section.menuItems.find(item => item.id === activeSection);
      if (activeMenu) {
        return getNestedProperty(t, activeMenu.labelKey);
      }

      // Chercher aussi dans les sous-items
      for (const item of section.menuItems) {
        if (item.subItems) {
          const activeSubMenu = item.subItems.find(subItem => subItem.id === activeSection);
          if (activeSubMenu) {
            return `${getNestedProperty(t, item.labelKey)} > ${getNestedProperty(t, activeSubMenu.labelKey)}`;
          }
        }
      }
    }
    return '';
  };

  const handleItemClick = (itemId: string) => {
    // Si c'est un sous-item d'organisation structure
    // if (itemId.startsWith('org-')) {
    //   setActiveSection('organisationstructure');
    //   setActiveSubItem(itemId);
    // }
    if (['departement', 'services', 'unites', 'categories'].includes(itemId)) {
      setActiveSection('organisationstructure');
      setActiveSubItem(itemId);
    }
    // Pour les sous-items d'événement
    else if (['natureEvenement', 'groupeEvenement', 'familleEvenement'].includes(itemId)) {
      setActiveSection('evenement');
      setActiveSubItem(itemId);
    }
    else if (['processusValidation', 'etapesValidation', 'contenusEmail'].includes(itemId)) {
      setActiveSection('validation');
      setActiveSubItem(itemId);
    }
    else {
      setActiveSection(itemId);
      setActiveSubItem(null);
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'etablissement':
        return <EtablissementForm />;
      case 'exercice':
        return <ExerciceList />;
      case 'campagne':
        return <Campagne />;
      case 'pointeuse':
        return <PointeuseList />;
      case 'work-period':
        return <ChangerPeriode />;
      case 'general':
        return <Parametres />;
      case 'organisation':
        return <OrganisationManagerParametre />;
      case 'organisationstructure':
        return <OrganisationManager activeSubItem={activeSubItem} />;
      case 'journeecalendrier':
        return <JourneeCalendrierManager />;
      case 'plagehoraire':
        return <PlageHoraireManager />;
      case 'typedesemaine':
        return <TypeSemaineManager />;
      case 'modelefeuilleactivite':
        return <FeuilleActiviteManager />;
      case 'population':
        return <PopulationManager />;
      case 'validation':
        return <ValidationManager activeSubItem={activeSubItem} />;
      case 'delegation':
        return <DelegationManager />;
      case 'joursferies':
        return <JourFerieManager />;
      case 'sanctions':
        return <SanctionManager />;
      case 'roles':
        return <RolesManager />;
      // case 'reglecalculevenement':
      //   return <ActiviteManager />;
      case 'initialisationsolde':
        return <ActiviteManager />;
      // Ajoutez les cas pour les sous-menus d'événement
      // case 'natureEvenement':
      //   return <NatureEvenementManager />;
      // case 'groupeevenement':
      //   return <GroupeManager />;

      // case 'familleEvenement':
      //   return <FamilleEvenementManager />;

      case 'evenement':
        return <EvenementManager activeSubItem={activeSubItem} />;
      case 'salarie':
        return <SalarieManager />;
      case 'ouverture':
        return <OuverturePeriodeManager />;
      default:
        return <div className="content-placeholder"><p>Contenu en développement</p></div>;
    }
  };

  return (
    <div className="dashboard">
      <Header
        userName="Nom de l'utilisateur"
        userRole={t.userProfile.administrator}
        society="SOCIETE"
        onToggleSidebar={() => setIsSidebarVisible(!isSidebarVisible)}
        isSidebarVisible={isSidebarVisible}
      />

      <div className="dashboard-content">
        <Sidebar
          activeItem={activeSection}
          onItemClick={handleItemClick}
          isVisible={isSidebarVisible}
          onToggle={() => setIsSidebarVisible(!isSidebarVisible)}
        />

        <main className={`main-content ${!isSidebarVisible ? 'expanded' : ''}`}>
          <div className="breadcrumb">
            <span>{t.sidebar.parameters}</span>
            <span className="separator">&gt;</span>
            <span>{getActiveMenuLabel()}</span>
          </div>

          <div className="content-area">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};