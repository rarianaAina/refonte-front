import type { ReactNode } from 'react';

interface ModalPreviewProps {
    children: ReactNode;
    title?: string;
    className?: string;
}

export const ModalPreview = ({ children, title, className = '' }: ModalPreviewProps) => {
    return (
        <div className={`modal-preview ${className}`}>
            {title && <h4 className="modal-preview-title">{title}</h4>}
            <div className="modal-preview-card">
                {children}
            </div>
        </div>
    );
};