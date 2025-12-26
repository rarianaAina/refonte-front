import { useState } from 'react';
import { DataTable } from '../../../common/DataTable';
import type { Column, Action } from '../../../common/DataTable';
import { useContenuMail } from '../../../../hooks/structure/validation/contenumail/useContenuMail';
import type { ContenuMail } from '../../../../types/structure/validation/contenumail/contenuMailTypes';
import { useTranslation } from '../../../../hooks/useTranslation';
import { CreateContenuMailModal } from './CreateContenuMailModal';

export const ContenuMailManager = () => {
    const {
        contenus,
        loading,
        saving,
        error,
        refreshContenus,
        createContenuMail,
        updateContenuMail,
        deleteContenuMail
    } = useContenuMail();

    const { t } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingContenu, setEditingContenu] = useState<ContenuMail | null>(null);

    // Fonction pour obtenir le label de l'étape
    const getEtapeLabel = (idEtape: number): string => {
        const etapes: Record<number, string> = {
            1: t.contenuMail.etape1,
            2: t.contenuMail.etape2,
            3: t.contenuMail.etape3,
            4: t.contenuMail.etape4,
        };
        return etapes[idEtape] || `Étape ${idEtape}`;
    };

    // Fonction pour formater le statut des champs
    const formatFieldStatus = (value: number): string => {
        return value === 1 ? t.common.yes : t.common.no;
    };

    // Colonnes du tableau
    const columns: Column<ContenuMail>[] = [
        {
            key: 'idEtape',
            label: t.contenuMail.etape,
            render: (value: number) => (
                <span className="badge badge-outline">
                    {getEtapeLabel(value)}
                </span>
            )
        },
        {
            key: 'entete',
            label: t.contenuMail.entete,
            render: (value: string) => value || '-'
        },
        {
            key: 'introduction',
            label: t.contenuMail.introduction,
            render: (value: string) => (
                <span className="truncate max-w-xs inline-block">
                    {value || '-'}
                </span>
            )
        },
        {
            key: 'matricule',
            label: t.contenuMail.matricule,
            render: (value: number) => (
                <span className={`badge ${value === 1 ? 'status-active' : 'status-inactive'}`}>
                    {formatFieldStatus(value)}
                </span>
            )
        },
        {
            key: 'demandeur',
            label: t.contenuMail.demandeur,
            render: (value: number) => (
                <span className={`badge ${value === 1 ? 'status-active' : 'status-inactive'}`}>
                    {formatFieldStatus(value)}
                </span>
            )
        }
    ];

    // Actions pour chaque ligne
    const actions: Action<ContenuMail>[] = [
        {
            label: t.common.edit,
            variant: 'outline',
            onClick: (contenu) => handleEdit(contenu)
        },
        {
            label: t.common.delete,
            variant: 'danger',
            onClick: (contenu) => handleDelete(contenu.idContenuMail)
        }
    ];

    const handleDelete = async (id: number) => {
        if (window.confirm(t.common.confirmDelete)) {
            await deleteContenuMail(id);
        }
    };

    const handleEdit = (contenu: ContenuMail) => {
        setEditingContenu(contenu);
        setIsModalOpen(true);
    };

    const handleCreateNew = () => {
        setEditingContenu(null);
        setIsModalOpen(true);
    };

    const handleSubmit = async (formData: any) => {
        let success: boolean;

        // Convertir les valeurs booléennes en nombres
        const processedData = {
            ...formData,
            matricule: formData.matricule ? 1 : 0,
            demandeur: formData.demandeur ? 1 : 0,
            poste: formData.poste ? 1 : 0,
            motif: formData.motif ? 1 : 0,
            nature: formData.nature ? 1 : 0,
            dateDebut: formData.dateDebut ? 1 : 0,
            dateFin: formData.dateFin ? 1 : 0,
            nbJour: formData.nbJour ? 1 : 0,
            dateCreation: formData.dateCreation ? 1 : 0,
            dateReprise: formData.dateReprise ? 1 : 0
        };

        if (editingContenu) {
            // Mode édition
            success = await updateContenuMail(editingContenu.idContenuMail, processedData);
        } else {
            // Mode création
            success = await createContenuMail(processedData);
        }

        if (success) {
            setIsModalOpen(false);
            setEditingContenu(null);
            await refreshContenus();
        }
    };

    return (
        <div className="contenu-mail-manager">
            <div className="content-header">
                <h3 style={{ color: "black" }}>
                    {t.contenuMail.title}
                    Contenu Email
                </h3>
                <p className="text-gray-600">
                    {t.contenuMail.subtitle}
                </p>
            </div>

            <DataTable
                title={t.contenuMail.tableTitle}
                data={contenus}
                columns={columns}
                actions={actions}
                loading={loading}
                saving={saving}
                error={error}
                onRefresh={refreshContenus}
                onCreateNew={handleCreateNew}
                createButtonLabel={t.contenuMail.newButton}
                showEntriesSelector={true}
                showPagination={true}
            />

            <CreateContenuMailModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingContenu(null);
                }}
                onSubmit={handleSubmit}
                loading={saving}
                contenu={editingContenu}
            />
        </div>
    );
};