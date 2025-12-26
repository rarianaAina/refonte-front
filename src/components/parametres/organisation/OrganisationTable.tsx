import React from 'react';
import type { Organisation } from '../../../types/organisation/organisationTypes';
import { Button } from '../common/Button';

interface OrganisationTableProps {
    data: Organisation[];
    onEdit: (organisation: Organisation) => void;
    onDelete: (id: number) => void;
}

const OrganisationTable: React.FC<OrganisationTableProps> = ({ data, onEdit, onDelete }) => {
    const handleDelete = (id: number, designation: string) => {
        if (window.confirm(`Êtes-vous sûr de vouloir supprimer l'organisation "${designation}" ?`)) {
            onDelete(id);
        }
    };

    if (data.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                </div>
                <h3 className="empty-state-title">Aucune organisation trouvée</h3>
                <p className="empty-state-description">
                    Aucune organisation n'a été créée pour le moment.
                    Cliquez sur "Nouvelle Organisation" pour en créer une.
                </p>
            </div>
        );
    }

    return (
        <div className="table-container">
            <table className="data-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Désignation</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item) => (
                        <tr key={item.idOrganisation}>
                            <td className="font-semibold">{item.idOrganisation}</td>
                            <td>{item.designation}</td>
                            <td>
                                <div className="action-buttons">
                                    <Button
                                        size="sm"
                                        onClick={() => onEdit(item)}
                                        title="Modifier l'organisation"
                                    >
                                        ✏️
                                    </Button>
                                    <Button
                                        size="sm"
                                        onClick={() => handleDelete(item.idOrganisation, item.designation)}
                                        title="Supprimer l'organisation"
                                    >
                                        🗑️
                                    </Button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default OrganisationTable;