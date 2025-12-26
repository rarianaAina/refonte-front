import React, { useState, useEffect } from 'react';
import { useTranslation } from '../../../../hooks/useTranslation';
import { useFormats } from '../../../../hooks/paramgen/useFormats';
import type { FormatConfig } from '../../../../types/paramgen/parametresTypes';

const FormatsSection: React.FC = () => {
  const { t } = useTranslation();
  const { data, organisations, loading, error, saving, saveData } = useFormats();
  const [localData, setLocalData] = useState<FormatConfig[]>([]);
  const [hasChanges, setHasChanges] = useState(false);

  // Types d'organisation fixes
  const organisationTypes = [
    { id: 1, nom: t.parametresGeneraux.labelDepartement, longueurDefaut: 10 },
    { id: 2, nom: t.parametresGeneraux.labelService, longueurDefaut: 10 },
    { id: 3, nom: t.parametresGeneraux.labelEtablissement, longueurDefaut: 5 },
    { id: 4, nom: t.parametresGeneraux.labelSalarie, longueurDefaut: 10 }
  ];

  useEffect(() => {
    if (data && data.length > 0) {
      setLocalData(data);
    } else {
      // Données par défaut si l'API ne retourne rien
      const defaultData = organisationTypes.map(org => ({
        id: org.id,
        intitule: org.nom,
        codePlan: 2, // A par défaut
        longueur: org.longueurDefaut,
        forme: 'left',
        carFillE: '',
        carFillA: org.nom === t.parametresGeneraux.labelDepartement ? 'AlphaN' : '',
        carFillL: org.nom === t.parametresGeneraux.labelDepartement ? 'Lettre' : '',
        justification: 0,
        typeMasque: 0,
        codeCaisse: 0,
        idOrganisation: org.id
      }));
      setLocalData(defaultData);
    }
  }, [data]);

  useEffect(() => {
    if (data && localData.length > 0) {
      const hasUnsavedChanges = JSON.stringify(localData) !== JSON.stringify(data);
      setHasChanges(hasUnsavedChanges);
    }
  }, [localData, data]);

  const handleSave = async () => {
    const success = await saveData(localData);
    if (success) {
      setHasChanges(false);
      alert(t.parametresGeneraux.successSave);
    }
  };

  const handleCancel = () => {
    if (data) {
      setLocalData(data);
      setHasChanges(false);
    }
  };

  const handleChange = (index: number, field: keyof FormatConfig, value: string | number) => {
    const newData = [...localData];
    newData[index] = {
      ...newData[index],
      [field]: field === 'codePlan' || field === 'longueur' || field === 'justification' || field === 'typeMasque' || field === 'codeCaisse' ? Number(value) : value
    };
    setLocalData(newData);
  };

  // Fonction utilitaire pour obtenir le display du format
  const getFormatDisplay = (codePlan: number): string => {
    switch (codePlan) {
      case 0: return t.parametresGeneraux.labelE_EntierNumerique;
      case 1: return t.parametresGeneraux.labelL_Lettre;
      case 2: return t.parametresGeneraux.labelA_Alphanumerique;
      default: return t.parametresGeneraux.labelA_Alphanumerique;
    }
  };

  // Fonction utilitaire pour obtenir le champ de caractères complémentaires
  const getCaracteresField = (codePlan: number): 'carFillE' | 'carFillL' | 'carFillA' => {
    switch (codePlan) {
      case 0: return 'carFillE';
      case 1: return 'carFillL';
      case 2: return 'carFillA';
      default: return 'carFillA';
    }
  };

  // Fonction utilitaire pour obtenir la valeur des caractères complémentaires
  const getCaracteresValue = (item: FormatConfig): string => {
    const field = getCaracteresField(item.codePlan);
    return item[field] || '';
  };

  if (loading) {
    return (
      <div style={{
        padding: '20px',
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div>{t.common.loading}</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
        color: '#d32f2f'
      }}>
        <div style={{ marginBottom: '10px' }}>{t.common.error}: {error}</div>
        <button
          onClick={() => window.location.reload()}
          style={{
            padding: '8px 16px',
            backgroundColor: '#f5f5f5',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {t.common.retry}
        </button>
      </div>
    );
  }

  return (
    <div style={{
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{
        marginBottom: '24px',
        color: '#333',
        fontSize: '24px',
        fontWeight: '600'
      }}>
        {t.parametresGeneraux.ongletFormats}
      </h2>

      {/* Tableau des formats */}
      <div style={{
        marginBottom: '24px',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        overflow: 'hidden'
      }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: '14px'
        }}>
          <thead>
            <tr style={{
              backgroundColor: '#f8f9fa',
              borderBottom: '2px solid #e0e0e0'
            }}>
              <th style={{
                padding: '16px 12px',
                textAlign: 'left',
                fontWeight: '600',
                color: '#333',
                width: '20%'
              }}>
                {t.parametresGeneraux.soustitreIntitule}
              </th>
              <th style={{
                padding: '16px 12px',
                textAlign: 'center',
                fontWeight: '600',
                color: '#333',
                width: '15%'
              }}>
                {t.parametresGeneraux.soustitreFormat}
              </th>
              <th style={{
                padding: '16px 12px',
                textAlign: 'center',
                fontWeight: '600',
                color: '#333',
                width: '10%'
              }}>
                {t.parametresGeneraux.soustitreLong}
              </th>
              <th style={{
                padding: '16px 12px',
                textAlign: 'center',
                fontWeight: '600',
                color: '#333',
                width: '20%'
              }}>
                {t.parametresGeneraux.soustitreCadrage}
              </th>
              <th style={{
                padding: '16px 12px',
                textAlign: 'center',
                fontWeight: '600',
                color: '#333',
                width: '35%'
              }}>
                {t.parametresGeneraux.titreCarComplementaires}
              </th>
            </tr>
          </thead>
          <tbody>
            {localData.map((item, index) => (
              <tr
                key={item.id || index}
                style={{
                  borderBottom: index < localData.length - 1 ? '1px solid #e0e0e0' : 'none',
                  backgroundColor: index % 2 === 0 ? '#fff' : '#fafafa'
                }}
              >
                {/* Intitulé */}
                <td style={{
                  padding: '16px 12px',
                  fontWeight: '500',
                  color: '#333'
                }}>
                  {item.intitule}
                </td>

                {/* Format */}
                <td style={{ padding: '16px 12px', textAlign: 'center' }}>
                  <select
                    value={item.codePlan}
                    onChange={(e) => handleChange(index, 'codePlan', parseInt(e.target.value))}
                    style={{
                      width: '80px',
                      padding: '8px 12px',
                      border: '1px solid #d0d0d0',
                      borderRadius: '4px',
                      backgroundColor: '#fff',
                      fontSize: '14px',
                      outline: 'none',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#007bff'}
                    onBlur={(e) => e.target.style.borderColor = '#d0d0d0'}
                  >
                    <option value={0}>{t.parametresGeneraux.labelE_EntierNumerique}</option>
                    <option value={1}>{t.parametresGeneraux.labelL_Lettre}</option>
                    <option value={2}>{t.parametresGeneraux.labelA_Alphanumerique}</option>
                  </select>
                </td>

                {/* Longueur */}
                <td style={{ padding: '16px 12px', textAlign: 'center' }}>
                  <input
                    type="number"
                    value={item.longueur}
                    onChange={(e) => handleChange(index, 'longueur', parseInt(e.target.value) || 0)}
                    min="1"
                    max="50"
                    style={{
                      width: '60px',
                      padding: '8px',
                      border: '1px solid #d0d0d0',
                      borderRadius: '4px',
                      textAlign: 'center',
                      fontSize: '14px',
                      outline: 'none',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#007bff'}
                    onBlur={(e) => e.target.style.borderColor = '#d0d0d0'}
                  />
                </td>

                {/* Cadrage */}
                <td style={{ padding: '16px 12px', textAlign: 'center' }}>
                  <select
                    value={item.forme}
                    onChange={(e) => handleChange(index, 'forme', e.target.value)}
                    style={{
                      width: '120px',
                      padding: '8px 12px',
                      border: '1px solid #d0d0d0',
                      borderRadius: '4px',
                      backgroundColor: '#fff',
                      fontSize: '14px',
                      outline: 'none',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#007bff'}
                    onBlur={(e) => e.target.style.borderColor = '#d0d0d0'}
                  >
                    <option value="left">{t.parametresGeneraux.leftAlignment}</option>
                    <option value="right">{t.parametresGeneraux.rightAlignment}</option>
                    <option value="center">{t.parametresGeneraux.centerAlignment}</option>
                  </select>
                </td>

                {/* Caractères complémentaires */}
                <td style={{ padding: '16px 12px', textAlign: 'center' }}>
                  <input
                    type="text"
                    value={getCaracteresValue(item)}
                    onChange={(e) => {
                      const field = getCaracteresField(item.codePlan);
                      handleChange(index, field, e.target.value);
                    }}
                    style={{
                      width: '100%',
                      maxWidth: '200px',
                      padding: '8px 12px',
                      border: '1px solid #d0d0d0',
                      borderRadius: '4px',
                      textAlign: 'center',
                      fontSize: '14px',
                      outline: 'none',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#007bff'}
                    onBlur={(e) => e.target.style.borderColor = '#d0d0d0'}
                    placeholder={getFormatDisplay(item.codePlan)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Légende */}
      <div style={{
        marginBottom: '24px',
        padding: '16px',
        backgroundColor: '#f8f9fa',
        borderRadius: '6px',
        border: '1px solid #e0e0e0'
      }}>
        <p style={{
          margin: '0 0 8px 0',
          fontSize: '14px',
          color: '#666',
          fontWeight: '500'
        }}>
          <strong>{t.parametresGeneraux.formatLegend}</strong>
        </p>
        <p style={{
          margin: 0,
          fontSize: '14px',
          color: '#666',
          fontWeight: '500'
        }}>
          <strong>{t.parametresGeneraux.labelNumerotationAutomatiqueMatricules}</strong>
        </p>
      </div>

      {/* Actions */}
      <div style={{
        display: 'flex',
        gap: '12px',
        alignItems: 'center',
        paddingTop: '20px',
        borderTop: '1px solid #e0e0e0'
      }}>
        <button
          onClick={handleSave}
          disabled={saving || !hasChanges}
          style={{
            padding: '12px 24px',
            backgroundColor: hasChanges ? '#007bff' : '#b0b0b0',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: (saving || !hasChanges) ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            fontWeight: '600',
            transition: 'background-color 0.2s',
            minWidth: '120px'
          }}
        >
          {saving ? t.common.saving : t.common.enregistrer}
        </button>

        <button
          onClick={handleCancel}
          disabled={saving || !hasChanges}
          style={{
            padding: '12px 24px',
            backgroundColor: 'transparent',
            color: hasChanges ? '#6c757d' : '#b0b0b0',
            border: `1px solid ${hasChanges ? '#6c757d' : '#b0b0b0'}`,
            borderRadius: '6px',
            cursor: (saving || !hasChanges) ? 'not-allowed' : 'pointer',
            fontSize: '14px',
            fontWeight: '500',
            transition: 'all 0.2s',
            minWidth: '100px'
          }}
        >
          {t.common.annuler}
        </button>

        {hasChanges && (
          <span style={{
            marginLeft: 'auto',
            fontSize: '14px',
            color: '#ff6b35',
            fontWeight: '500'
          }}>
            {t.parametresGeneraux.unsavedChanges}
          </span>
        )}
      </div>
    </div>
  );
};

export default FormatsSection;