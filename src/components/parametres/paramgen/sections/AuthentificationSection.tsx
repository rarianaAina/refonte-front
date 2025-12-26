import React, { useState, useEffect } from 'react';
import { useTranslation } from '../../../../hooks/useTranslation';
import { useAuthentification } from '../../../../hooks/paramgen/useAuthentification';
import type { AuthentificationConfig } from '../../../../types/paramgen/parametresTypes';

const AuthentificationSection: React.FC = () => {
  const { t } = useTranslation();
  const { data, loading, error, saving, saveData } = useAuthentification();
  const [localData, setLocalData] = useState<AuthentificationConfig>({
    id: 0,
    activeDirectory: {
      active: false,
      domaine: '',
      serveur: '',
      portLdap: 389,
      utilisateurLdap: '',
      motDePasseLdap: ''
    },
    politiqueMotDePasse: {
      validiteMois: 90,
      exigerMinuscule: true,
      exigerMajuscule: true,
      exigerChiffre: true,
      exigerSpecial: false,
      longueurMin: 8,
      longueurMax: 16,
      caractereAutorise: ''
    }
  });

  useEffect(() => {
    if (data) {
      setLocalData(data);
    }
  }, [data]);

  const handleSave = async () => {
    const success = await saveData(localData);
    if (success) {
      alert(t.parametresGeneraux.successSave);
    }
  };

  const handleCancel = () => {
    if (data) {
      setLocalData(data);
    }
  };

  const handleActiveDirectoryChange = (field: keyof typeof localData.activeDirectory, value: any) => {
    setLocalData(prev => ({
      ...prev,
      activeDirectory: {
        ...prev.activeDirectory,
        [field]: value
      }
    }));
  };

  const handlePolitiqueChange = (field: keyof typeof localData.politiqueMotDePasse, value: any) => {
    setLocalData(prev => ({
      ...prev,
      politiqueMotDePasse: {
        ...prev.politiqueMotDePasse,
        [field]: value
      }
    }));
  };

  if (loading) return <div className="loading">{t.common.loading}</div>;
  if (error) return <div className="error-message">{t.common.error}: {error}</div>;

  return (
    <div className="section-container">
      <h2>{t.parametresGeneraux.ongletAuthentification}</h2>

      {/* Active Directory Section */}
      <div className="subsection">
        <h3>{t.parametresGeneraux.labelActiveDirectory}</h3>
        <div className="checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={localData.activeDirectory.active}
              onChange={(e) => handleActiveDirectoryChange('active', e.target.checked)}
            />
            {t.parametresGeneraux.labelActiveDirectory}
          </label>
        </div>

        {localData.activeDirectory.active && (
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="domaine">{t.parametresGeneraux.labelDomaine}</label>
              <input
                type="text"
                id="domaine"
                value={localData.activeDirectory.domaine}
                onChange={(e) => handleActiveDirectoryChange('domaine', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="serveur">{t.parametresGeneraux.labelServeur}</label>
              <input
                type="text"
                id="serveur"
                value={localData.activeDirectory.serveur}
                onChange={(e) => handleActiveDirectoryChange('serveur', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="portLdap">{t.parametresGeneraux.labelPortLDAP} *</label>
              <input
                type="number"
                id="portLdap"
                value={localData.activeDirectory.portLdap}
                onChange={(e) => handleActiveDirectoryChange('portLdap', parseInt(e.target.value))}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="utilisateurLdap">{t.parametresGeneraux.labelUtilisateurLDAP}</label>
              <input
                type="text"
                id="utilisateurLdap"
                value={localData.activeDirectory.utilisateurLdap}
                onChange={(e) => handleActiveDirectoryChange('utilisateurLdap', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="motDePasseLdap">{t.parametresGeneraux.labelMotDePasseLDAP}</label>
              <input
                type="password"
                id="motDePasseLdap"
                value={localData.activeDirectory.motDePasseLdap}
                onChange={(e) => handleActiveDirectoryChange('motDePasseLdap', e.target.value)}
              />
            </div>
          </div>
        )}
      </div>

      <hr />

      {/* Politique de mot de passe Section */}
      <div className="subsection">
        <h3>{t.parametresGeneraux.labelPolitiqueMotDePasse}</h3>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="validiteMois">{t.parametresGeneraux.labelDureeValiditeMois} *</label>
            <div className="input-with-unit">
              <input
                type="number"
                id="validiteMois"
                value={localData.politiqueMotDePasse.validiteMois}
                onChange={(e) => handlePolitiqueChange('validiteMois', parseInt(e.target.value))}
                min="1"
                required
              />
              <span className="input-unit">{t.parametresGeneraux.months}</span>
            </div>
          </div>
        </div>

        <div className="checkbox-section">
          <h4>{t.parametresGeneraux.allowedCharacters} *</h4>
          <div className="checkbox-group-grid">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={localData.politiqueMotDePasse.exigerMinuscule}
                onChange={(e) => handlePolitiqueChange('exigerMinuscule', e.target.checked)}
              />
              {t.parametresGeneraux.labelCaracteresAutorisesMinuscule}
            </label>

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={localData.politiqueMotDePasse.exigerMajuscule}
                onChange={(e) => handlePolitiqueChange('exigerMajuscule', e.target.checked)}
              />
              {t.parametresGeneraux.labelCaracteresAutorisesMajuscule}
            </label>

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={localData.politiqueMotDePasse.exigerChiffre}
                onChange={(e) => handlePolitiqueChange('exigerChiffre', e.target.checked)}
              />
              {t.parametresGeneraux.labelCaracteresAutorisesChiffre}
            </label>

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={localData.politiqueMotDePasse.exigerSpecial}
                onChange={(e) => handlePolitiqueChange('exigerSpecial', e.target.checked)}
              />
              {t.parametresGeneraux.labelCaracteresAutorisesCaracteresSpeciaux}
            </label>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="longueurMin">{t.parametresGeneraux.labelLongueur} {t.parametresGeneraux.minimum}</label>
          <input
            type="number"
            id="longueurMin"
            value={localData.politiqueMotDePasse.longueurMin}
            onChange={(e) => handlePolitiqueChange('longueurMin', parseInt(e.target.value))}
            min="1"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="longueurMax">{t.parametresGeneraux.labelLongueur} {t.parametresGeneraux.maximum}</label>
          <input
            type="number"
            id="longueurMax"
            value={localData.politiqueMotDePasse.longueurMax}
            onChange={(e) => handlePolitiqueChange('longueurMax', parseInt(e.target.value))}
            min="1"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="caractereAutorise">{t.parametresGeneraux.allowedCharacters}</label>
          <input
            type="text"
            id="caractereAutorise"
            value={localData.politiqueMotDePasse.caractereAutorise}
            onChange={(e) => handlePolitiqueChange('caractereAutorise', e.target.value)}
            required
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

export default AuthentificationSection;