import React, { useState, useEffect } from 'react';
import { useTranslation } from '../../../../hooks/useTranslation';
import { useConges } from '../../../../hooks/paramgen/useConges';
import { natureCongeService } from '../../../../services/natureconge/natureCongeService';
import type { CongesConfig } from '../../../../types/paramgen/parametresTypes';
import type { NatureCongeConfig } from '../../../../types/natureconge/natureCongeTypes';

const CongesSection: React.FC = () => {
  const { t } = useTranslation();
  const { data, loading, error, saving, saveData } = useConges();
  const [naturesConge, setNaturesConge] = useState<NatureCongeConfig[]>([]);
  const [loadingNatures, setLoadingNatures] = useState(false);
  const [localData, setLocalData] = useState<CongesConfig>({
    idParamDroit: 0,
    droit: 0,
    idNature: 0,
    anterieur: 0
  });

  // Charger les natures de congé
  useEffect(() => {
    const fetchNaturesConge = async () => {
      setLoadingNatures(true);
      try {
        const natureData = await natureCongeService.getNature();
        setNaturesConge(Array.isArray(natureData) ? natureData : [natureData]);
      } catch (error) {
        console.error('Erreur lors du chargement des natures de congé:', error);
      } finally {
        setLoadingNatures(false);
      }
    };

    fetchNaturesConge();
  }, []);

  useEffect(() => {
    if (data && Array.isArray(data) && data.length > 0) {
      const firstItem = data[0];
      setLocalData({
        idParamDroit: firstItem.idParamDroit || 0,
        droit: firstItem.droit || 0,
        idNature: firstItem.idNature || 0,
        anterieur: firstItem.anterieur || 0
      });
    }
  }, [data]);

  const handleSave = async () => {
    const success = await saveData(localData);
    if (success) {
      alert(t.parametresGeneraux.successSave);
    }
  };

  const handleCancel = () => {
    if (data && Array.isArray(data) && data.length > 0) {
      const firstItem = data[0];
      setLocalData({
        idParamDroit: firstItem.idParamDroit || 0,
        droit: firstItem.droit || 0,
        idNature: firstItem.idNature || 0,
        anterieur: firstItem.anterieur || 0
      });
    }
  };

  const handleInputChange = (field: keyof CongesConfig, value: string) => {
    const numericValue = value === '' ? 0 : parseInt(value, 10) || 0;
    setLocalData(prev => ({
      ...prev,
      [field]: numericValue
    }));
  };

  const handleNatureChange = (idNature: number) => {
    setLocalData(prev => ({
      ...prev,
      idNature: idNature
    }));
  };

  if (loading) return <div className="loading">{t.common.loading}</div>;
  if (error) return <div className="error-message">{t.common.error}: {error}</div>;

  return (
    <div className="section-container">
      <h2>{t.parametresGeneraux.ongletConges}</h2>

      <div className="form-grid">
        <div className="form-group-2">
          <label htmlFor="natureDuConge">{t.parametresGeneraux.labelNatureConge} *</label>
          <select
            id="natureDuConge"
            value={localData.idNature}
            onChange={(e) => handleNatureChange(parseInt(e.target.value))}
            required
            disabled={loadingNatures}
          >
            <option value={0}>{t.parametresGeneraux.selectNature}</option>
            {naturesConge.map((nature) => (
              <option key={nature.idNature} value={nature.idNature}>
                {nature.code} - {nature.intitule}
              </option>
            ))}
          </select>
          {loadingNatures && <div className="loading-small">{t.parametresGeneraux.loadingNatures}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="droit">{t.parametresGeneraux.labelNombreMoisAnciennete} *</label>
          <input
            type="number"
            id="droit"
            value={localData.droit}
            onChange={(e) => handleInputChange('droit', e.target.value)}
            min="0"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="anterieur">{t.parametresGeneraux.labelNombreJoursAnterieurs}</label>
          <input
            type="number"
            id="anterieur"
            value={localData.anterieur}
            onChange={(e) => handleInputChange('anterieur', e.target.value)}
            min="0"
          />
        </div>

        <div className="form-group">
          <label htmlFor="congeSupplementaire">{t.parametresGeneraux.labelCongeSupplementaire}</label>
          <input
            type="number"
            id="congeSupplementaire"
            value={localData.droit}
            onChange={(e) => handleInputChange('droit', e.target.value)}
            min="0"
          />
        </div>
      </div>

      <div className="section-actions">
        <button
          className="btn btn-primary"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? t.common.saving : t.common.enregistrer}
        </button>
        <button
          className="btn btn-outline"
          onClick={handleCancel}
          disabled={saving}
        >
          {t.common.annuler}
        </button>
      </div>
    </div>
  );
};

export default CongesSection;