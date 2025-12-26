import React, { useState } from 'react';
import { usePopulations } from '../../../hooks/structure/population/usePopulation';
import { useUnite } from '../../../hooks/structure/organisation/useUnites';
import { useService } from '../../../hooks/structure/organisation/useServices';
import { useCategorie } from '../../../hooks/structure/organisation/useCategorie';
import { Button } from '../../parametres/common/Button';
import type { ActiviteFilters } from '../../../types/structure/initialisationsolde/activiteTypes';

interface ActiviteFiltersProps {
    onApplyFilters: (filters: ActiviteFilters) => void;
    onResetFilters: () => void;
    initialFilters?: ActiviteFilters;
}

export const ActiviteFiltersComponent: React.FC<ActiviteFiltersProps> = ({
    onApplyFilters,
    onResetFilters,
    initialFilters = {}
}) => {
    const [localFilters, setLocalFilters] = useState<ActiviteFilters>(initialFilters);

    const { populations, loading: loadingPopulations } = usePopulations();
    const { unites, loading: loadingUnites } = useUnite();
    const { services, loading: loadingServices } = useService();
    const { categories, loading: loadingCategories } = useCategorie();

    const handleChange = (field: keyof ActiviteFilters, value: any) => {
        setLocalFilters(prev => ({
            ...prev,
            [field]: value === '' ? undefined : value
        }));
    };

    const handleApply = () => {
        onApplyFilters(localFilters);
    };

    const handleReset = () => {
        setLocalFilters({});
        onResetFilters();
    };

    const currentYear = new Date().getFullYear();
    const yearOptions = Array.from({ length: 10 }, (_, i) => currentYear - i);

    return (
        <div className="activite-filters">
            <div className="filters-grid">
                {/* Population */}
                <div className="filter-group">
                    <label>Population</label>
                    <select
                        value={localFilters.population || ''}
                        onChange={(e) => handleChange('population', e.target.value ? parseInt(e.target.value) : null)}
                        disabled={loadingPopulations}
                    >
                        <option value="">Toutes les populations</option>
                        {populations.map((population) => (
                            <option key={population.idPopulation} value={population.idPopulation}>
                                {population.intitule}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Unité */}
                <div className="filter-group">
                    <label>Unité</label>
                    <select
                        value={localFilters.unite || ''}
                        onChange={(e) => handleChange('unite', e.target.value ? parseInt(e.target.value) : null)}
                        disabled={loadingUnites}
                    >
                        <option value="">Toutes les unités</option>
                        {unites.map((unite) => (
                            <option key={unite.idUnite} value={unite.idUnite}>
                                {unite.intitule}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Service */}
                <div className="filter-group">
                    <label>Service</label>
                    <select
                        value={localFilters.service || ''}
                        onChange={(e) => handleChange('service', e.target.value ? parseInt(e.target.value) : null)}
                        disabled={loadingServices}
                    >
                        <option value="">Tous les services</option>
                        {services.map((service) => (
                            <option key={service.idService} value={service.idService}>
                                {service.intitule}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Catégorie */}
                <div className="filter-group">
                    <label>Catégorie</label>
                    <select
                        value={localFilters.categorie || ''}
                        onChange={(e) => handleChange('categorie', e.target.value ? parseInt(e.target.value) : null)}
                        disabled={loadingCategories}
                    >
                        <option value="">Toutes les catégories</option>
                        {categories.map((categorie) => (
                            <option key={categorie.idCategorie} value={categorie.idCategorie}>
                                {categorie.intitule}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Matricule */}
                <div className="filter-group">
                    <label>Matricule</label>
                    <input
                        type="text"
                        value={localFilters.matricule || ''}
                        onChange={(e) => handleChange('matricule', e.target.value)}
                        placeholder="Rechercher par matricule"
                    />
                </div>

                {/* Nom et Prénoms */}
                <div className="filter-group">
                    <label>Nom et Prénoms</label>
                    <input
                        type="text"
                        value={localFilters.nomPrenoms || ''}
                        onChange={(e) => handleChange('nomPrenoms', e.target.value)}
                        placeholder="Rechercher par nom"
                    />
                </div>

                {/* Exercice */}
                <div className="filter-group">
                    <label>Exercice</label>
                    <select
                        value={localFilters.exercice || ''}
                        onChange={(e) => handleChange('exercice', e.target.value ? parseInt(e.target.value) : null)}
                    >
                        <option value="">Tous les exercices</option>
                        {yearOptions.map((year) => (
                            <option key={year} value={year}>
                                {year}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="filter-actions">
                <Button
                    type="button"
                    variant="outline"
                    onClick={handleReset}
                >
                    Réinitialiser
                </Button>
                <Button
                    type="button"
                    variant="primary"
                    onClick={handleApply}
                >
                    Appliquer les filtres
                </Button>
            </div>
        </div>
    );
};