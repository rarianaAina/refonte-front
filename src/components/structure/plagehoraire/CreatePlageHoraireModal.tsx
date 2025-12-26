import { useState, useEffect } from 'react';
import { Button } from '../../parametres/common/Button';
import { useTranslation } from '../../../hooks/useTranslation';
import { useJourneesCalendrier } from '../../../hooks/structure/journeecalendrier/useJourneeCalendrier';
import type { JourneeCalendrier } from '../../../types/structure/journeecalendrier/journeeCalendrierTypes';
import '../../../styles/modal.css';
import type { PlageHoraire } from '../../../types/structure/plagehoraire/plageHoraireTypes';


interface CreatePlageHoraireModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => void;
    loading?: boolean;
    plage?: PlageHoraire | null; // Pour l'édition
}

export const CreatePlageHoraireModal = ({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    plage
}: CreatePlageHoraireModalProps) => {
    const { t } = useTranslation();
    const { journees } = useJourneesCalendrier();

    const [formData, setFormData] = useState({
        idPlageHoraire: 0,
        code: '',
        // Horaires avec cases à cocher
        ie1: 0, e1: '00:00:00',
        ie2: 0, e2: '00:00:00',
        ie3: 0, e3: '00:00:00',
        ie4: 0, e4: '00:00:00',
        s1: '00:00:00',
        s2: '00:00:00',
        s3: '00:00:00',
        s4: '00:00:00',
        // Pauses avec cases à cocher
        iPause: 0, pause: 0,
        iptPause1: 0, ptPause1: 0,
        iptPause2: 0, ptPause2: 0,
        // Tolérance
        tol_ret: 0,
        tol_sortie: 0,
        // Autres cases à cocher
        rupture: 0,
        isam: 0, es: '00:00:00', ss: '00:00:00',
        // Configuration
        idJournee: 0,
        nbJour: 0,
        hebdo: 0
    });

    // Déterminer si on est en mode édition
    const isEditing = Boolean(plage);

    // Initialiser le formulaire avec les données de la plage à éditer
    useEffect(() => {
        if (isOpen) {
            if (plage) {
                // Mode édition : pré-remplir avec les données existantes
                setFormData({
                    idPlageHoraire: plage.idPlageHoraire || 0,
                    code: plage.code || '',
                    ie1: plage.ie1 || 0, e1: plage.e1 || '00:00:00',
                    ie2: plage.ie2 || 0, e2: plage.e2 || '00:00:00',
                    ie3: plage.ie3 || 0, e3: plage.e3 || '00:00:00',
                    ie4: plage.ie4 || 0, e4: plage.e4 || '00:00:00',
                    s1: plage.s1 || '00:00:00',
                    s2: plage.s2 || '00:00:00',
                    s3: plage.s3 || '00:00:00',
                    s4: plage.s4 || '00:00:00',
                    iPause: plage.iPause || 0, pause: plage.pause || 0,
                    iptPause1: plage.iptPause1 || 0, ptPause1: plage.ptPause1 || 0,
                    iptPause2: plage.iptPause2 || 0, ptPause2: plage.ptPause2 || 0,
                    tol_ret: plage.tol_ret || 0,
                    tol_sortie: plage.tol_sortie || 0,
                    rupture: plage.rupture || 0,
                    isam: plage.isam || 0, es: plage.es || '00:00:00', ss: plage.ss || '00:00:00',
                    idJournee: plage.idJournee || 0,
                    nbJour: plage.nbJour || 0,
                    hebdo: plage.hebdo || 0
                });
            } else {
                // Mode création : formulaire vide
                setFormData({
                    idPlageHoraire: 0,
                    code: '',
                    ie1: 0, e1: '00:00:00',
                    ie2: 0, e2: '00:00:00',
                    ie3: 0, e3: '00:00:00',
                    ie4: 0, e4: '00:00:00',
                    s1: '00:00:00',
                    s2: '00:00:00',
                    s3: '00:00:00',
                    s4: '00:00:00',
                    iPause: 0, pause: 0,
                    iptPause1: 0, ptPause1: 0,
                    iptPause2: 0, ptPause2: 0,
                    tol_ret: 0,
                    tol_sortie: 0,
                    rupture: 0,
                    isam: 0, es: '00:00:00', ss: '00:00:00',
                    idJournee: 0,
                    nbJour: 0,
                    hebdo: 0
                });
            }
        }
    }, [isOpen, plage]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.code.trim()) {
            onSubmit(formData);
        }
    };

    const handleClose = () => {
        onClose();
    };

    const handleChange = (field: string, value: any) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const toggleCheckbox = (field: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: prev[field as keyof typeof prev] === 1 ? 0 : 1
        }));
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal xlarge-modal">
                <div className="modal-header">
                    <h2>
                        {isEditing ? 'Modifier la plage horaire' : 'Nouvelle plage horaire'}
                        {isEditing && <span className="edit-indicator"> - {formData.code}</span>}
                    </h2>
                    <button className="modal-close" onClick={handleClose}>×</button>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-scrollable">
                        {/* Code */}
                        <div className="form-group">
                            <label htmlFor="code" className="required">Code *</label>
                            <input
                                id="code"
                                type="text"
                                value={formData.code}
                                onChange={(e) => handleChange('code', e.target.value)}
                                placeholder="Code de la plage horaire"
                                required
                                disabled={loading}
                                readOnly={isEditing} // Le code ne devrait pas être modifiable en édition
                            />
                            {isEditing && <small className="hint">Le code ne peut pas être modifié</small>}
                        </div>

                        {/* Section E1/S1 */}
                        <div className="form-section">
                            <h4>Plage principale</h4>
                            <div className="checkbox-time-group">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={formData.ie1 === 1}
                                        onChange={() => toggleCheckbox('ie1')}
                                        disabled={loading}
                                    />
                                    <span className="checkmark"></span>
                                    E1
                                </label>
                                <div className="time-inputs">
                                    <input
                                        type="time"
                                        value={formData.e1.substring(0, 5)}
                                        onChange={(e) => handleChange('e1', e.target.value + ':00')}
                                        disabled={formData.ie1 === 0 || loading}
                                    />
                                    <input
                                        type="time"
                                        value={formData.s1.substring(0, 5)}
                                        onChange={(e) => handleChange('s1', e.target.value + ':00')}
                                        disabled={formData.ie1 === 0 || loading}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Petite pause 1 */}
                        <div className="form-section">
                            <h4>Petite pause 1</h4>
                            <div className="checkbox-time-group">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={formData.ie2 === 1}
                                        onChange={() => toggleCheckbox('ie2')}
                                        disabled={loading}
                                    />
                                    <span className="checkmark"></span>
                                    E2
                                </label>
                                <div className="time-inputs">
                                    <input
                                        type="time"
                                        value={formData.e2.substring(0, 5)}
                                        onChange={(e) => handleChange('e2', e.target.value + ':00')}
                                        disabled={formData.ie2 === 0 || loading}
                                    />
                                    <input
                                        type="time"
                                        value={formData.s2.substring(0, 5)}
                                        onChange={(e) => handleChange('s2', e.target.value + ':00')}
                                        disabled={formData.ie2 === 0 || loading}
                                    />
                                </div>
                            </div>

                            <div className="checkbox-time-group">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={formData.ie3 === 1}
                                        onChange={() => toggleCheckbox('ie3')}
                                        disabled={loading}
                                    />
                                    <span className="checkmark"></span>
                                    E3
                                </label>
                                <div className="time-inputs">
                                    <input
                                        type="time"
                                        value={formData.e3.substring(0, 5)}
                                        onChange={(e) => handleChange('e3', e.target.value + ':00')}
                                        disabled={formData.ie3 === 0 || loading}
                                    />
                                    <input
                                        type="time"
                                        value={formData.s3.substring(0, 5)}
                                        onChange={(e) => handleChange('s3', e.target.value + ':00')}
                                        disabled={formData.ie3 === 0 || loading}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Petite pause 2 */}
                        <div className="form-section">
                            <h4>Petite pause 2</h4>
                            <div className="checkbox-time-group">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={formData.ie4 === 1}
                                        onChange={() => toggleCheckbox('ie4')}
                                        disabled={loading}
                                    />
                                    <span className="checkmark"></span>
                                    E4
                                </label>
                                <div className="time-inputs">
                                    <input
                                        type="time"
                                        value={formData.e4.substring(0, 5)}
                                        onChange={(e) => handleChange('e4', e.target.value + ':00')}
                                        disabled={formData.ie4 === 0 || loading}
                                    />
                                    <input
                                        type="time"
                                        value={formData.s4.substring(0, 5)}
                                        onChange={(e) => handleChange('s4', e.target.value + ':00')}
                                        disabled={formData.ie4 === 0 || loading}
                                    />
                                </div>
                            </div>

                            <div className="checkbox-time-group">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={formData.iPause === 1}
                                        onChange={() => toggleCheckbox('iPause')}
                                        disabled={loading}
                                    />
                                    <span className="checkmark"></span>
                                    Pause
                                </label>
                                <div className="time-inputs">
                                    <input
                                        type="number"
                                        value={formData.pause}
                                        onChange={(e) => handleChange('pause', parseInt(e.target.value) || 0)}
                                        min="0"
                                        disabled={formData.iPause === 0 || loading}
                                        placeholder="min"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Tolérance */}
                        <div className="form-section">
                            <h4>Tolérance</h4>
                            <div className="time-grid">
                                <div className="form-group">
                                    <label>Tolérance retard (min)</label>
                                    <input
                                        type="number"
                                        value={formData.tol_ret}
                                        onChange={(e) => handleChange('tol_ret', parseInt(e.target.value) || 0)}
                                        min="0"
                                        disabled={loading}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Tolérance sortie (min)</label>
                                    <input
                                        type="number"
                                        value={formData.tol_sortie}
                                        onChange={(e) => handleChange('tol_sortie', parseInt(e.target.value) || 0)}
                                        min="0"
                                        disabled={loading}
                                    />
                                </div>
                            </div>
                            <div className="checkbox-time-group">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={formData.rupture === 1}
                                        onChange={() => toggleCheckbox('rupture')}
                                        disabled={loading}
                                    />
                                    <span className="checkmark"></span>
                                    Rupture mi-nuit
                                </label>
                            </div>
                        </div>

                        {/* Samedi */}
                        <div className="form-section">
                            <h4>Samedi</h4>
                            <div className="checkbox-time-group">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={formData.isam === 1}
                                        onChange={() => toggleCheckbox('isam')}
                                        disabled={loading}
                                    />
                                    <span className="checkmark"></span>
                                    Samedi
                                </label>
                                <div className="time-inputs">
                                    <input
                                        type="time"
                                        value={formData.es.substring(0, 5)}
                                        onChange={(e) => handleChange('es', e.target.value + ':00')}
                                        disabled={formData.isam === 0 || loading}
                                        placeholder="E"
                                    />
                                    <input
                                        type="time"
                                        value={formData.ss.substring(0, 5)}
                                        onChange={(e) => handleChange('ss', e.target.value + ':00')}
                                        disabled={formData.isam === 0 || loading}
                                        placeholder="S"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Configuration */}
                        <div className="form-section">
                            <h4>Configuration</h4>
                            <div className="time-grid">
                                <div className="form-group">
                                    <label>Nombre jours par semaine</label>
                                    <input
                                        type="number"
                                        value={formData.nbJour}
                                        onChange={(e) => handleChange('nbJour', parseInt(e.target.value) || 0)}
                                        min="0"
                                        max="7"
                                        disabled={loading}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Journée</label>
                                    <select
                                        value={formData.idJournee}
                                        onChange={(e) => handleChange('idJournee', parseInt(e.target.value))}
                                        disabled={loading}
                                    >
                                        <option value={0}>Sélectionner une journée</option>
                                        {journees.map(journee => (
                                            <option key={journee.idJournee} value={journee.idJournee}>
                                                {journee.code}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Heure hebdo</label>
                                    <input
                                        type="number"
                                        value={formData.hebdo}
                                        onChange={(e) => handleChange('hebdo', parseInt(e.target.value) || 0)}
                                        min="0"
                                        disabled={loading}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="modal-actions">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleClose}
                            disabled={loading}
                        >
                            {t.common.cancel}
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            loading={loading}
                            disabled={!formData.code.trim()}
                        >
                            {isEditing ? t.common.save : t.common.create}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};