import React, { useEffect } from 'react';
import { Button } from '../../parametres/common/Button';
import { useTranslation } from '../../../hooks/useTranslation';
import '../../../styles/modal.css';

// Types génériques pour le Modal
export interface ModalField {
    name: string;
    type: 'text' | 'number' | 'date' | 'checkbox' | 'select' | 'textarea';
    label: string;
    required?: boolean;
    placeholder?: string;
    min?: number;
    max?: number;
    step?: number;
    options?: { value: string | number; label: string }[];
    description?: string;
    suffix?: string;
    disabled?: boolean;
    render?: (field: ModalField, value: any, onChange: (value: any) => void) => React.ReactNode;
}

export interface ModalProps<T = any> {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: T) => void;
    loading?: boolean;
    title: string;
    fields: ModalField[];
    initialData?: T;
    submitLabel?: string;
    cancelLabel?: string;
    renderFooter?: (formData: T, isValid: boolean) => React.ReactNode;
    validate?: (formData: T) => boolean;
    mode?: 'create' | 'edit';
    showPreview?: boolean;
    renderPreview?: (formData: T) => React.ReactNode;
}

export const Modal = <T extends Record<string, any>>({
    isOpen,
    onClose,
    onSubmit,
    loading = false,
    title,
    fields,
    initialData = {} as T,
    submitLabel,
    cancelLabel,
    renderFooter,
    validate,
    mode = 'create',
    showPreview = false,
    renderPreview
}: ModalProps<T>) => {
    const { t } = useTranslation();

    // État pour les données du formulaire
    const [formData, setFormData] = React.useState<T>(initialData);
    const [errors, setErrors] = React.useState<Record<string, string>>({});

    // Réinitialiser le formulaire quand le modal s'ouvre/ferme
    useEffect(() => {
        if (isOpen) {
            setFormData(initialData);
            setErrors({});
        }
    }, [isOpen, initialData]);

    // Validation
    const isValid = validate ? validate(formData) :
        fields.every(field => {
            if (field.required) {
                const value = formData[field.name];
                return value !== undefined && value !== null && value !== '' &&
                    (typeof value !== 'string' || value.trim() !== '');
            }
            return true;
        });

    const handleClose = () => {
        if (!loading) {
            onClose();
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isValid) {
            onSubmit(formData);
        }
    };

    const handleChange = (fieldName: string, value: any) => {
        setFormData(prev => ({
            ...prev,
            [fieldName]: value
        }));

        // Effacer l'erreur quand l'utilisateur commence à taper
        if (errors[fieldName]) {
            setErrors(prev => ({
                ...prev,
                [fieldName]: ''
            }));
        }
    };

    const renderField = (field: ModalField) => {
        const value = formData[field.name] ?? '';
        const error = errors[field.name];

        // Si un render personnalisé est fourni
        if (field.render) {
            return field.render(field, value, (val) => handleChange(field.name, val));
        }

        switch (field.type) {
            case 'text':
            case 'number':
            case 'date':
                return (
                    <div className="form-group">
                        <label htmlFor={field.name} className={field.required ? 'required' : ''}>
                            {field.label}
                        </label>
                        {field.type === 'number' && field.suffix ? (
                            <div className="input-with-suffix">
                                <input
                                    id={field.name}
                                    type={field.type}
                                    value={value}
                                    onChange={(e) => handleChange(field.name, field.type === 'number' ?
                                        (e.target.value === '' ? '' : Number(e.target.value)) :
                                        e.target.value)}
                                    placeholder={field.placeholder}
                                    required={field.required}
                                    disabled={loading || field.disabled}
                                    min={field.min}
                                    max={field.max}
                                    step={field.step}
                                    className={`${error ? 'input-error' : ''} ${field.type === 'number' ? 'text-right' : ''}`}
                                />
                                <span className="input-suffix">{field.suffix}</span>
                            </div>
                        ) : (
                            <input
                                id={field.name}
                                type={field.type}
                                value={value}
                                onChange={(e) => handleChange(field.name, field.type === 'number' ?
                                    (e.target.value === '' ? '' : Number(e.target.value)) :
                                    e.target.value)}
                                placeholder={field.placeholder}
                                required={field.required}
                                disabled={loading || field.disabled}
                                min={field.min}
                                max={field.max}
                                step={field.step}
                                className={error ? 'input-error' : ''}
                            />
                        )}
                        {field.description && (
                            <small className="field-description">{field.description}</small>
                        )}
                        {error && <div className="error-message">{error}</div>}
                    </div>
                );

            case 'checkbox':
                return (
                    <div className="form-group">
                        <label className="checkbox-label-large">
                            <input
                                type="checkbox"
                                checked={Boolean(value)}
                                onChange={(e) => handleChange(field.name, e.target.checked ? 1 : 0)}
                                disabled={loading || field.disabled}
                            />
                            <span className="checkmark"></span>
                            <div>
                                <span className="checkbox-label-text">{field.label}</span>
                                {field.description && (
                                    <small className="checkbox-label-description">
                                        {field.description}
                                    </small>
                                )}
                            </div>
                        </label>
                    </div>
                );

            case 'select':
                return (
                    <div className="form-group">
                        <label htmlFor={field.name} className={field.required ? 'required' : ''}>
                            {field.label}
                        </label>
                        <select
                            id={field.name}
                            value={value}
                            onChange={(e) => handleChange(field.name, e.target.value)}
                            required={field.required}
                            disabled={loading || field.disabled}
                            className={error ? 'input-error' : ''}
                        >
                            <option value="">{field.placeholder || 'Sélectionner...'}</option>
                            {field.options?.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                        {field.description && (
                            <small className="field-description">{field.description}</small>
                        )}
                        {error && <div className="error-message">{error}</div>}
                    </div>
                );

            case 'textarea':
                return (
                    <div className="form-group">
                        <label htmlFor={field.name} className={field.required ? 'required' : ''}>
                            {field.label}
                        </label>
                        <textarea
                            id={field.name}
                            value={value}
                            onChange={(e) => handleChange(field.name, e.target.value)}
                            placeholder={field.placeholder}
                            required={field.required}
                            disabled={loading || field.disabled}
                            rows={4}
                            className={error ? 'input-error' : ''}
                        />
                        {field.description && (
                            <small className="field-description">{field.description}</small>
                        )}
                        {error && <div className="error-message">{error}</div>}
                    </div>
                );

            default:
                return null;
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h2>{title}</h2>
                    <button
                        className="modal-close"
                        onClick={handleClose}
                        disabled={loading}
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-scrollable">
                        {fields.map((field) => (
                            <React.Fragment key={field.name}>
                                {renderField(field)}
                            </React.Fragment>
                        ))}

                        {showPreview && renderPreview && (
                            <div className="form-preview">
                                <h4 className="form-preview-title">
                                    {t.common.preview || 'Aperçu'}
                                </h4>
                                <div className="preview-card">
                                    {renderPreview(formData)}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="modal-actions">
                        {renderFooter ? (
                            renderFooter(formData, isValid)
                        ) : (
                            <>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleClose}
                                    disabled={loading}
                                >
                                    {cancelLabel || t.common.cancel}
                                </Button>
                                <Button
                                    type="submit"
                                    variant="primary"
                                    loading={loading}
                                    disabled={!isValid}
                                >
                                    {submitLabel || (mode === 'edit' ? t.common.save : t.common.create)}
                                </Button>
                            </>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};