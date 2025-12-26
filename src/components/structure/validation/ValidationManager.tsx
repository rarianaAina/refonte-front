import React from 'react';
import { EtapeValidationManager } from './etapevalidation/EtapeValidationManager';
import { ProcessusValidationManager } from './processusvalidation/ProcessusValidationManager';
import { ContenuMailManager } from './contenusmail/ContenuMailManager';

interface ValidationManagerProps {
    activeSubItem?: string | null;
}

export const ValidationManager = ({ activeSubItem }: ValidationManagerProps) => {
    switch (activeSubItem) {
        case 'etapesValidation':
            return <EtapeValidationManager />;
        case 'processusValidation':
            return <ProcessusValidationManager />;
        case 'contenusEmail':
            return <ContenuMailManager />;
        default:
            return (
                <div className="validation-dashboard">
                    <h1>Gestion des Validations</h1>
                    <div className="validation-cards">
                        <div className="validation-card">
                            <h3>Étapes de Validation</h3>
                            <p>Configurez les différentes étapes de validation</p>
                        </div>
                        <div className="validation-card">
                            <h3>Processus de Validation</h3>
                            <p>Créez et gérez les processus de validation</p>
                        </div>
                        <div className="validation-card">
                            <h3>Contenus d'Email</h3>
                            <p>Gérez les modèles d'emails</p>
                        </div>
                    </div>
                </div>
            );
    }
};