import { useState, useEffect } from 'react';
import { useTranslation } from '../../../hooks/useTranslation';
import { useEtablissement } from '../../../hooks/useEtablissement';
import '../../../styles/etablissement.css';
import { IdentificationTab } from './IdentificationTab';
import { ParameterTab } from './ParameterTab';
import type { FormData } from '../../../types/etablissementTypes';

export const EtablissementForm = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'identification' | 'parameter'>('identification');
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const {
    data: formData,
    loading,
    saving,
    error,
    saveEtablissement
  } = useEtablissement();

  const [localFormData, setLocalFormData] = useState<FormData | null>(null);

  useEffect(() => {
    if (formData) {
      setLocalFormData(formData);
    }
  }, [formData]);

  const handleSave = async () => {
    if (!localFormData) return;

    setSaveMessage(null);
    const result = await saveEtablissement(localFormData);

    setSaveMessage(result.success ? '✓ Sauvegardé' : `✗ ${result.message}`);
    setTimeout(() => setSaveMessage(null), 2000);
  };

  const handleCancel = () => {
    if (formData) setLocalFormData(formData);
    setSaveMessage(null);
  };

  if (loading) return <div className="eta-loading">Chargement...</div>;
  if (error) return <div className="eta-error">Erreur: {error}</div>;
  if (!localFormData) return <div className="eta-error">Aucune donnée</div>;

  return (
    <div className="eta-form-container">
      {saving && <div className="eta-saving">Sauvegarde...</div>}
      {saveMessage && (
        <div className={`eta-message ${saveMessage.includes('✗') ? 'eta-error' : 'eta-success'}`}>
          {saveMessage}
        </div>
      )}

      <div className="eta-tabs">
        <button
          className={`eta-tab ${activeTab === 'identification' ? 'eta-tab-active' : ''}`}
          onClick={() => setActiveTab('identification')}
        >
          Identification
        </button>
        <button
          className={`eta-tab ${activeTab === 'parameter' ? 'eta-tab-active' : ''}`}
          onClick={() => setActiveTab('parameter')}
        >
          Paramètres
        </button>
      </div>

      <div className="eta-tab-content">
        {activeTab === 'identification' && (
          <IdentificationTab
            formData={localFormData}
            setFormData={setLocalFormData}
          />
        )}

        {activeTab === 'parameter' && (
          <ParameterTab
            formData={localFormData}
            setFormData={setLocalFormData}
          />
        )}

        <div className="eta-actions">
          <button type="button" className="eta-btn eta-btn-primary" onClick={handleSave}>
            Enregistrer
          </button>
          <button type="button" className="eta-btn eta-btn-secondary" onClick={handleCancel}>
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
};