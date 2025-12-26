import React, { useState } from 'react';
import { useTranslation } from '../../../../hooks/useTranslation';

const ExerciceSection: React.FC = () => {
  const { t } = useTranslation();
  const today = new Date().toISOString().split("T")[0];
  const currentYear = new Date().getFullYear();

  const [localData, setLocalData] = useState({
    anneeEnCours: currentYear,
    dateDuJour: today
  });

  const handleSave = () => {
    console.log("Données sauvegardées :", localData);
    alert(t.parametresGeneraux.successSave);
  };

  const handleCancel = () => {
    setLocalData({
      anneeEnCours: currentYear,
      dateDuJour: today
    });
  };

  return (
    <div className="section-container">
      <h2>{t.parametresGeneraux.ongletExercice}</h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          marginBottom: "20px",
          marginLeft: "10px"
        }}
      >
        <div>
          <label htmlFor="anneeEnCours">{t.parametresGeneraux.labelAnneeEncours} *</label>
          <input
            type="number"
            id="anneeEnCours"
            value={localData.anneeEnCours}
            onChange={(e) =>
              setLocalData(prev => ({
                ...prev,
                anneeEnCours: parseInt(e.target.value)
              }))
            }
            required
            style={{ marginTop: "5px", padding: "8px", marginLeft: "-120px", height: "37px" }}
          />
        </div>

        <div>
          <label htmlFor="dateDuJour">{t.common.labelDatedujour}</label>
          <input
            type="date"
            id="dateDuJour"
            value={localData.dateDuJour}
            onChange={(e) =>
              setLocalData(prev => ({
                ...prev,
                dateDuJour: e.target.value
              }))
            }
            style={{ marginTop: "5px", padding: "8px", width: "181px" }}
          />
        </div>
      </div>

      <div className="section-actions" style={{ display: "flex", gap: "10px" }}>
        <button
          className="btn btn-primary"
          onClick={handleSave}
        >
          {t.common.enregistrer}
        </button>

        <button
          className="btn btn-outline"
          onClick={handleCancel}
        >
          {t.common.annuler}
        </button>
      </div>
    </div>
  );
};

export default ExerciceSection;