import type { EtablissementFormProps } from '../../../types/etablissementTypes';

export const IdentificationTab = ({
  formData,
  setFormData
}: EtablissementFormProps) => {
  const handleChange = (field: keyof FormData, value: string) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  const handleNumberChange = (field: keyof FormData, value: string) => {
    setFormData({
      ...formData,
      [field]: value === '' ? 0 : parseInt(value, 10)
    });
  };

  // Sections avec titres mais arrangement compact
  const sections = [
    {
      title: 'Identification',
      fields: [
        { label: 'ID Établissement', field: 'idEta', type: 'number', disabled: true },
        { label: 'Code Établissement', field: 'codeEtab', type: 'text' },
        { label: 'Intitulé', field: 'intitule', type: 'text' },
        { label: 'Activité', field: 'activite', type: 'text' },
        { label: 'ID Pays', field: 'idPays', type: 'number' }
      ]
    },
    {
      title: 'Adresse',
      fields: [
        { label: 'Rue 1', field: 'rue1', type: 'text', fullWidth: true },
        { label: 'Rue 2', field: 'rue2', type: 'text', fullWidth: true },
        { label: 'Code Postal', field: 'codePostal', type: 'text' }
      ]
    },
    {
      title: 'Télécommunication',
      fields: [
        { label: 'Téléphone 1', field: 'telephone1', type: 'text' },
        { label: 'Téléphone 2', field: 'telephone2', type: 'text' },
        { label: 'Fax', field: 'fax', type: 'text' }
      ]
    },
    {
      title: 'Immatriculation',
      fields: [
        { label: 'Numéro TVA', field: 'tva', type: 'text' },
        { label: 'Code NAF', field: 'codeNAF', type: 'text' },
        { label: 'Numéro CNAPS', field: 'numCnaps', type: 'text' }
      ]
    },
    {
      title: 'Informations générales',
      fields: [
        { label: 'Flag Infos', field: 'flagInfosGenerales', type: 'number' },
        { label: 'Correction Auto', field: 'correctionAuto', type: 'text' },
        { label: 'Commentaire', field: 'commentaire', type: 'text', fullWidth: true }
      ]
    }
  ];

  return (
    <div className="eta-identification">
      {sections.map((section, idx) => (
        <div key={idx} className="eta-section">
          <h4 className="eta-section-title">{section.title}</h4>
          <div className="eta-fields-grid">
            {section.fields.map((field) => (
              <div
                key={field.field}
                className={`eta-field ${field.fullWidth ? 'eta-field-full' : ''}`}
              >
                <label className="eta-label">{field.label}</label>
                <input
                  type={field.type}
                  value={formData[field.field as keyof FormData] as string || ''}
                  onChange={(e) =>
                    field.type === 'number'
                      ? handleNumberChange(field.field as keyof FormData, e.target.value)
                      : handleChange(field.field as keyof FormData, e.target.value)
                  }
                  disabled={field.disabled}
                  className="eta-input"
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};