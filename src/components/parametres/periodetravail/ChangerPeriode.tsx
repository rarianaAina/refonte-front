import React from 'react';
import { usePeriodesOuvertes } from '../../../hooks/campagne/usePeriodeOuverte';

interface ChangerPeriodeProps {
    onPeriodeChange?: () => void;
    className?: string;
}

export const ChangerPeriode: React.FC<ChangerPeriodeProps> = ({
    onPeriodeChange,
    className = ''
}) => {
    const {
        periodesOuvertes,
        periodeCourante,
        periodeSelectionnee,
        setPeriodeSelectionnee,
        loading,
        error,
        changerPeriodeEnCours
    } = usePeriodesOuvertes();

    const handleChangerPeriode = async () => {
        const success = await changerPeriodeEnCours();
        if (success) {
            onPeriodeChange?.();
            // Optionnel: recharger la page pour voir le changement
            setTimeout(() => window.location.reload(), 1000);
        }
    };

    if (loading && periodesOuvertes.length === 0) {
        return <div className={className}>Chargement des périodes...</div>;
    }

    if (error && periodesOuvertes.length === 0) {
        return (
            <div className={className}>
                <div className="error-message">Erreur: {error}</div>
                <button onClick={() => window.location.reload()}>Réessayer</button>
            </div>
        );
    }

    if (periodesOuvertes.length === 0) {
        return (
            <div className={className}>
                <p>Aucune période ouverte disponible</p>
            </div>
        );
    }

    return (
        <div className={`changer-periode ${className}`}>
            {/* Affichage de la période courante */}
            {/* {periodeCourante && (
                <div style={{
                    marginBottom: '1rem',
                    padding: '0.5rem',
                    backgroundColor: '#f8f9fa',
                    borderRadius: '4px',
                    border: '1px solid #e9ecef'
                }}>
                    <strong>Période actuelle : </strong>
                    {getPeriodeDisplayName(periodeCourante)}
                </div>
            )} */}

            <h3>Changer la période en cours</h3>

            {error && (
                <div className="error-message" style={{ color: 'red', marginBottom: '1rem' }}>
                    {error}
                </div>
            )}

            <div className="form-group-2">
                <label htmlFor="periode-select">Sélectionner une période : </label>
                <select
                    id="periode-select"
                    value={periodeSelectionnee}
                    onChange={(e) => setPeriodeSelectionnee(Number(e.target.value))}
                    disabled={loading}
                    className="form-select"
                >
                    {periodesOuvertes.map((periode) => (
                        <option
                            key={periode.idPeriode}
                            value={periode.idPeriode}
                        >
                            {getPeriodeDisplayName(periode)}
                            {periode.ptravail === 1 && ' (Actuelle)'}
                        </option>
                    ))}
                </select>
            </div>

            <button
                onClick={handleChangerPeriode}
                disabled={!periodeSelectionnee || loading || periodeSelectionnee === periodeCourante?.idPeriode}
                className="btn btn-primary"
                style={{
                    backgroundColor: periodeSelectionnee === periodeCourante?.idPeriode ? '#6c757d' : '#007bff'
                }}
            >
                {loading ? 'Changement en cours...' : 'Changer période'}
            </button>

            {periodeSelectionnee === periodeCourante?.idPeriode && (
                <div style={{
                    marginTop: '0.5rem',
                    fontSize: '0.875rem',
                    color: '#6c757d',
                    fontStyle: 'italic'
                }}>
                    Cette période est déjà la période courante
                </div>
            )}
        </div>
    );
};

// Helper pour formater les dates
const formatDate = (dateString: string): string => {
    try {
        return new Date(dateString).toLocaleDateString('fr-FR');
    } catch {
        return dateString;
    }
};

// Helper pour générer le nom d'affichage de la période
const getPeriodeDisplayName = (periode: any): string => {
    // Utiliser periodeLabel si disponible, sinon générer un nom
    if (periode.periodeLabel) {
        return periode.periodeLabel;
    }

    // Générer un nom à partir des autres champs
    const mois = periode.mois || 'Mois';
    const annee = periode.debut ? new Date(periode.debut).getFullYear() : 'N/A';
    return `${mois} ${annee} (du ${formatDate(periode.debut)} au ${formatDate(periode.fin)})`;
};

export default ChangerPeriode;