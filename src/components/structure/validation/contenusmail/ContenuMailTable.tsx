import React from 'react';
import { useTranslation } from '../../../../hooks/useTranslation';
import type { ContenuMail } from '../../../../types/structure/validation/contenumail/contenuMailTypes';

interface ContenuMailTableProps {
    data: ContenuMail[];
    onEdit?: (contenu: ContenuMail) => void;
    onDelete?: (id: number) => void;
}

const ContenuMailTable: React.FC<ContenuMailTableProps> = ({ data, onEdit, onDelete }) => {
    const { t } = useTranslation();

    const getEtapeLabel = (idEtape: number): string => {
        const etapes: Record<number, string> = {
            1: t.contenuMail.etape1,
            2: t.contenuMail.etape2,
            3: t.contenuMail.etape3,
            4: t.contenuMail.etape4,
            // Ajouter d'autres étapes selon vos besoins
        };
        return etapes[idEtape] || t.contenuMail.etapeUnknown;
    };

    const getFieldStatus = (value: number): { label: string, class: string } => {
        if (value === 1) {
            return { label: t.common.yes, class: 'status-active' };
        }
        return { label: t.common.no, class: 'status-inactive' };
    };

    if (data.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                            d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                </div>
                <h3 className="empty-state-title">{t.contenuMail.noContentFound}</h3>
                <p className="empty-state-description">
                    {t.contenuMail.noContentDescription}
                </p>
            </div>
        );
    }

    return (
        <div className="table-container">
            <table className="data-table">
                <thead>
                    <tr>
                        <th>{t.contenuMail.etape}</th>
                        <th>{t.contenuMail.entete}</th>
                        <th>{t.contenuMail.introduction}</th>
                        <th>{t.contenuMail.matricule}</th>
                        <th>{t.contenuMail.demandeur}</th>
                        <th>{t.contenuMail.nature}</th>
                        <th className="text-center">{t.common.actions}</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((contenu) => {
                        const matriculeStatus = getFieldStatus(contenu.matricule);
                        const demandeurStatus = getFieldStatus(contenu.demandeur);
                        const natureStatus = getFieldStatus(contenu.nature);

                        return (
                            <tr key={contenu.idContenuMail}>
                                <td>
                                    <span className="badge badge-outline">
                                        {getEtapeLabel(contenu.idEtape)}
                                    </span>
                                </td>
                                <td className="font-medium text-gray-900">
                                    {contenu.entete || '-'}
                                </td>
                                <td className="max-w-xs truncate">
                                    {contenu.introduction || '-'}
                                </td>
                                <td>
                                    <span className={`badge ${matriculeStatus.class}`}>
                                        {matriculeStatus.label}
                                    </span>
                                </td>
                                <td>
                                    <span className={`badge ${demandeurStatus.class}`}>
                                        {demandeurStatus.label}
                                    </span>
                                </td>
                                <td>
                                    <span className={`badge ${natureStatus.class}`}>
                                        {natureStatus.label}
                                    </span>
                                </td>
                                <td className="text-center">
                                    <div className="flex justify-center space-x-2">
                                        {onEdit && (
                                            <button
                                                type="button"
                                                onClick={() => onEdit(contenu)}
                                                className="btn btn-outline btn-sm"
                                                title={t.common.edit}
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                            </button>
                                        )}
                                        {onDelete && (
                                            <button
                                                type="button"
                                                onClick={() => onDelete(contenu.idContenuMail)}
                                                className="btn btn-danger btn-sm"
                                                title={t.common.delete}
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default ContenuMailTable;