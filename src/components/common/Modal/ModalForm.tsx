import type { ReactNode } from 'react';

interface ModalFormProps {
    children: ReactNode;
    scrollable?: boolean;
}

export const ModalForm = ({ children, scrollable = true }: ModalFormProps) => {
    return (
        <div className={`modal-form-content ${scrollable ? 'form-scrollable' : ''}`}>
            {children}
        </div>
    );
};