import type { EtablissementFormProps } from '../../../types/etablissementTypes';

export const ParameterTab = ({ formData, setFormData }: EtablissementFormProps) => {
  const handleChange = (field: keyof FormData, value: string | number | boolean) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  const handleNumberChange = (field: keyof FormData, value: string) => {
    const numValue = value === '' ? 0 : parseInt(value, 10);
    handleChange(field, numValue);
  };

  // Sections pour les paramètres
  const parameterSections = [
    {
      title: 'Paramètres temps',
      fields: [
        {
          label: 'Début semaine',
          field: 'debutSemaine',
          type: 'select',
          options: [
            { value: 1, label: 'Lundi' }, { value: 2, label: 'Mardi' },
            { value: 3, label: 'Mercredi' }, { value: 4, label: 'Jeudi' },
            { value: 5, label: 'Vendredi' }, { value: 6, label: 'Samedi' },
            { value: 7, label: 'Dimanche' }
          ]
        },
        {
          label: 'Début année',
          field: 'debutAnnee',
          type: 'select',
          options: Array.from({ length: 12 }, (_, i) => ({
            value: i + 1,
            label: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
              'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'][i]
          }))
        },
        { label: 'Périodes ouvertes', field: 'ouvert', type: 'number', min: 0, max: 10 }
      ]
    },
    {
      title: 'Paramètres pointage',
      fields: [
        { label: 'Nombre lignes', field: 'nbLigne', type: 'number', min: 1, max: 50 },
        { label: 'Tenir compte I/O', field: 'tenirIO', type: 'checkbox' },
        { label: 'Écart journée', field: 'ecartJourne', type: 'number', min: 0, max: 24 },
        { label: 'Intervalle minimum', field: 'intervalle', type: 'text', placeholder: '00:00:00' },
        { label: 'Début', field: 'debut', type: 'text' },
        { label: 'Fin', field: 'fin', type: 'text' }
      ]
    }
  ];

  const renderField = (field: any) => {
    const value = formData[field.field as keyof FormData];

    if (field.type === 'select') {
      return (
        <select
          value={value as number || ''}
          onChange={(e) => handleChange(field.field as keyof FormData, parseInt(e.target.value))}
          className="eta-param-input"
        >
          {field.options?.map((opt: any) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      );
    }

    if (field.type === 'checkbox') {
      return (
        <input
          type="checkbox"
          checked={value === 1}
          onChange={(e) => handleChange(field.field as keyof FormData, e.target.checked ? 1 : 0)}
          className="eta-param-checkbox"
        />
      );
    }

    if (field.type === 'number') {
      return (
        <input
          type="number"
          value={value as number || ''}
          onChange={(e) => handleNumberChange(field.field as keyof FormData, e.target.value)}
          className="eta-param-input"
          min={field.min}
          max={field.max}
        />
      );
    }

    return (
      <input
        type="text"
        value={value as string || ''}
        onChange={(e) => handleChange(field.field as keyof FormData, e.target.value)}
        className="eta-param-input"
        placeholder={field.placeholder}
      />
    );
  };

  return (
    <div className="eta-parameters">
      {parameterSections.map((section, idx) => (
        <div key={idx} className="eta-section">
          <h4 className="eta-section-title">{section.title}</h4>
          <div className="eta-params-grid">
            {section.fields.map((field) => (
              <div key={field.field} className={`eta-param-row ${field.type === 'checkbox' ? 'eta-param-checkbox-row' : ''}`}>
                <label className="eta-param-label">{field.label}</label>
                {renderField(field)}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};