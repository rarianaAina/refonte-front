import type { ReactNode } from 'react';

interface ModalFormRowProps {
    children: ReactNode;
    className?: string;
}

export const ModalFormRow = ({ children, className = '' }: ModalFormRowProps) => {
    return (
        <div className={`modal-form-row ${className}`}>
            {children}
        </div>
    );
};