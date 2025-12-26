import React from 'react';
import { NatureManager } from './natureevenement/NatureEvenement';
import { GroupeManager } from './groupeevenement/GroupeEvenementManager';
import { FamilleManager } from './familleevenement/FamilleEvenementManager';
//import { FamilleEvenementManager } from './FamilleEvenementManager';

interface EvenementManagerProps {
    activeSubItem?: string | null;
}

export const EvenementManager = ({ activeSubItem }: EvenementManagerProps) => {
    switch (activeSubItem) {
        case 'natureEvenement':
            return <NatureManager />;
        case 'groupeEvenement':
            return <GroupeManager />;
        case 'familleEvenement':
            return <FamilleManager />;
        default:
            return (
                <div className="content-container">
                    <h1>Gestion des Événements</h1>
                    <p>Sélectionnez une catégorie dans le menu de gauche.</p>
                </div>
            );
    }
};