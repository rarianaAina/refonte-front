import React, { useState } from 'react';
import { useTranslation } from '../../../hooks/useTranslation';
import ExerciceSection from './sections/ExerciceSection';
import FormatsSection from './sections/FormatsSection';
import CongesSection from './sections/CongesSection';
import EmailSection from './sections/EmailSection';
import AuthentificationSection from './sections/AuthentificationSection';
import SessionSection from './sections/SessionSection';
import '../../../styles/parametres.css';

export const Parametres: React.FC = () => {
  const { t } = useTranslation();
  const [activeSection, setActiveSection] = useState<string>('exercice');

  const navigationItems = [
    { id: 'exercice', label: t.parametresGeneraux.ongletExercice },
    { id: 'formats', label: t.parametresGeneraux.ongletFormats },
    { id: 'conges', label: t.parametresGeneraux.ongletConges },
    { id: 'email', label: t.parametresGeneraux.ongletEmail },
    { id: 'authentification', label: t.parametresGeneraux.ongletAuthentification },
    { id: 'session', label: t.parametresGeneraux.ongletSession }
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'exercice':
        return <ExerciceSection />;
      case 'formats':
        return <FormatsSection />;
      case 'conges':
        return <CongesSection />;
      case 'email':
        return <EmailSection />;
      case 'authentification':
        return <AuthentificationSection />;
      case 'session':
        return <SessionSection />;
      default:
        return <ExerciceSection />;
    }
  };

  return (
    <div className="parametresddd-container">
      <header className="parametres-header">
        <h1>{t.sidebar.generalParameters}</h1>
        <nav className="parametres-navigation">
          {navigationItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => setActiveSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <hr />

      <div className="parametres-content">
        {renderSection()}
      </div>
    </div>
  );
};

export default Parametres;