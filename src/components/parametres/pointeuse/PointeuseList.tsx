import { useState } from 'react';
import { usePointeuse } from '../../../hooks/pointeuse/usePointeuse';
import { PointeuseForm } from './PointeuseForm';
import { Button } from '../common/Button';
import type { Pointeuse } from '../../../types/pointeuse/pointeuseTypes';
import '../../../styles/pointeuse.css';

export const PointeuseList = () => {
    const {
        pointeuses,
        typesPointeuse,
        statutsPointeuse,
        loading,
        saving,
        error,
        ajouterPointeuse,
        modifierPointeuse,
        supprimerPointeuse,
        connecterPointeuse,
        loadPointeuses
    } = usePointeuse();

    const [showForm, setShowForm] = useState(false);
    const [editingPointeuse, setEditingPointeuse] = useState<Pointeuse | null>(null);
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    const handleFormSuccess = async (formData: any) => {
        setShowForm(false);
        setEditingPointeuse(null);

        if (editingPointeuse) {
            const result = await modifierPointeuse(editingPointeuse.idPointeuse, formData);
            if (result.success) {
                alert('Pointeuse modifiée avec succès');
            } else {
                alert(`Erreur: ${result.message}`);
            }
        } else {
            const result = await ajouterPointeuse(formData);
            if (result.success) {
                alert('Pointeuse ajoutée avec succès');
            } else {
                alert(`Erreur: ${result.message}`);
            }
        }
    };

    const handleEdit = (pointeuse: Pointeuse) => {
        setEditingPointeuse(pointeuse);
        setShowForm(true);
    };

    const handleDelete = async (id: number) => {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette pointeuse ?')) {
            const result = await supprimerPointeuse(id);
            if (result.success) {
                alert('Pointeuse supprimée avec succès');
            } else {
                alert(`Erreur: ${result.message}`);
            }
        }
    };

    const handleConnecter = async (id: number) => {
        if (confirm('Êtes-vous sûr de vouloir connecter cette pointeuse ?')) {
            const result = await connecterPointeuse(id);
            if (result.success) {
                alert('Pointeuse connectée avec succès');
            } else {
                alert(`Erreur: ${result.message}`);
            }
        }
    }
    const getTypePointeuseLabel = (typeId: number) => {
        const type = typesPointeuse.find(t => t.idTypePointeuse === typeId);
        return type ? `${type.marque} - ${type.intitule}` : 'Type inconnu';
    };

    const getStatutLabel = (statutId: number) => {
        const statut = statutsPointeuse.find(s => s.idStatut === statutId);
        return statut ? statut.libelle : 'Statut inconnu';
    };

    // Pagination
    const startIndex = (currentPage - 1) * entriesPerPage;
    const endIndex = startIndex + entriesPerPage;
    const currentPointeuses = pointeuses.slice(startIndex, endIndex);
    const totalPages = Math.ceil(pointeuses.length / entriesPerPage);

    if (loading) {
        return (
            <div className="pointeuse-container">
                <div className="loading">
                    <div className="loading-spinner"></div>
                    Chargement des pointeuses...
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="pointeuse-container">
                <div className="error-message">
                    Erreur: {error}
                    <Button variant="primary" onClick={() => loadPointeuses()}>
                        Réessayer
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="pointeuse-container">
            <div className="header-actions">
                <h1>Configuration pointeuse</h1>
                <Button
                    variant="primary"
                    onClick={() => {
                        setEditingPointeuse(null);
                        setShowForm(true);
                    }}
                    disabled={saving}
                    loading={saving}
                >
                    {saving ? 'Création...' : 'Nouvelle pointeuse'}
                </Button>
            </div>

            {showForm && (
                <PointeuseForm
                    pointeuse={editingPointeuse}
                    typesPointeuse={typesPointeuse}
                    statutsPointeuse={statutsPointeuse}
                    onClose={() => {
                        setShowForm(false);
                        setEditingPointeuse(null);
                    }}
                    onSuccess={handleFormSuccess}
                    saving={saving}
                />
            )}

            <div className="table-container">
                <div className="table-header">
                    <div className="entries-selector">
                        <span>Afficher</span>
                        <select
                            value={entriesPerPage}
                            onChange={(e) => {
                                setEntriesPerPage(Number(e.target.value));
                                setCurrentPage(1);
                            }}
                        >
                            <option value={10}>10</option>
                            <option value={25}>25</option>
                            <option value={50}>50</option>
                            <option value={100}>100</option>
                        </select>
                        <span>entrées</span>
                    </div>
                </div>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nom</th>
                            <th>Adresse IP</th>
                            <th>Type</th>
                            <th>Statut</th>
                            <th>Port</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentPointeuses.map((pointeuse) => (
                            <tr key={pointeuse.idPointeuse}>
                                <td>{pointeuse.idPointeuse}</td>
                                <td>{pointeuse.nomPointeuse}</td>
                                <td>{pointeuse.ipAdresse}</td>
                                <td>{getTypePointeuseLabel(pointeuse.typePointeuseId)}</td>
                                <td>{getStatutLabel(pointeuse.statutId)}</td>
                                <td>{pointeuse.port}</td>
                                <td className="actions">
                                    <Button
                                        variant="success"
                                        size="sm"
                                        onClick={() => handleEdit(pointeuse)}
                                        title="Modifier la pointeuse"
                                        disabled={saving}
                                    >
                                        ✏️
                                    </Button>
                                    <Button
                                        variant="warning"
                                        size="sm"
                                        onClick={() => handleDelete(pointeuse.idPointeuse)}
                                        title="Supprimer la pointeuse"
                                        disabled={saving}
                                    >
                                        🗑️
                                    </Button>
                                    <Button
                                        variant="warning"
                                        size="sm"
                                        onClick={() => handleConnecter(pointeuse.idPointeuse)}
                                        title="Connecter la pointeuse"
                                        disabled={saving}
                                    >
                                        Connecter
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="table-footer">
                    <div className="entries-info">
                        Affichage de {startIndex + 1} à {Math.min(endIndex, pointeuses.length)} sur {pointeuses.length} entrées
                    </div>
                    <div className="pagination">
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={currentPage === 1 || saving}
                            onClick={() => setCurrentPage(currentPage - 1)}
                        >
                            Précédent
                        </Button>
                        <span>Page {currentPage}</span>
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={currentPage === totalPages || saving}
                            onClick={() => setCurrentPage(currentPage + 1)}
                        >
                            Suivant
                        </Button>
                    </div>
                </div>
            </div>

            {saving && (
                <div className="saving-indicator">
                    Mise à jour en cours...
                </div>
            )}
        </div>
    );
};