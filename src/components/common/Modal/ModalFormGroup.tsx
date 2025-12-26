import type { ReactNode } from 'react';

interface ModalFormGroupProps {
    children: ReactNode;
    label?: string;
    htmlFor?: string;
    required?: boolean;
    error?: string;
    className?: string;
}

export const ModalFormGroup = ({
    children,
    label,
    htmlFor,
    required = false,
    error,
    className = ''
}: ModalFormGroupProps) => {
    return (
        <div className={`modal-form-group ${className}`}>
            {label && (
                <label htmlFor={htmlFor} className={`modal-form-label ${required ? 'required' : ''}`}>
                    {label}
                </label>
            )}
            {children}
            {error && <div className="modal-form-error">{error}</div>}
        </div>
    );
};