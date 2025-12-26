import React, { useState, useEffect } from 'react';
import { useTranslation } from '../../../../hooks/useTranslation';
import { useSession } from '../../../../hooks/paramgen/useSession';
import type { SessionConfig, CreateSessionConfig } from '../../../../types/paramgen/parametresTypes';

const SessionSection: React.FC = () => {
  const { t } = useTranslation();
  const { data, loading, error, saving, saveData } = useSession();
  const [localData, setLocalData] = useState<SessionConfig>({
    idSessionParam: 0,
    duree: 900,
    autoDeconnexion: 60
  });

  useEffect(() => {
    if (data) {
      setLocalData(data);
    }
  }, [data]);

  const handleSave = async () => {
    const dataToSave: CreateSessionConfig = {
      duree: localData.duree,
      autoDeconnexion: localData.autoDeconnexion
    };

    const success = await saveData(dataToSave);
    if (success) {
      alert(t.parametresGeneraux.successSave);
    }
  };

  const handleCancel = () => {
    if (data) {
      setLocalData(data);
    }
  };

  if (loading) return <div className="loading">{t.common.loading}</div>;
  if (error) return <div className="error-message">{t.common.error}: {error}</div>;

  return (
    <div className="section-container">
      <h2>{t.parametresGeneraux.ongletSession}</h2>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="duree">{t.parametresGeneraux.labelDureeSession} *</label>
          <div className="input-with-unit">
            <input
              type="number"
              id="duree"
              value={localData.duree}
              onChange={(e) => setLocalData(prev => ({
                ...prev,
                duree: parseInt(e.target.value) || 0
              }))}
              min="0"
              required
            />
            <span className="input-unit">{t.parametresGeneraux.labelSecondes}</span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="autoDeconnexion">{t.parametresGeneraux.labelDeconnexionAutomatique} *</label>
          <div className="input-with-unit">
            <input
              type="number"
              id="autoDeconnexion"
              value={localData.autoDeconnexion}
              onChange={(e) => setLocalData(prev => ({
                ...prev,
                autoDeconnexion: parseInt(e.target.value) || 0
              }))}
              min="0"
              required
            />
            <span className="input-unit">{t.parametresGeneraux.labelSecondes}</span>
          </div>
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

export default SessionSection;