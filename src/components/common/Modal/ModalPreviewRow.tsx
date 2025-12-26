interface ModalPreviewRowProps {
    label: string;
    value: string | number | React.ReactNode;
    className?: string;
}

export const ModalPreviewRow = ({ label, value, className = '' }: ModalPreviewRowProps) => {
    return (
        <div className={`modal-preview-row ${className}`}>
            <span className="modal-preview-label">{label}:</span>
            <span className="modal-preview-value">{value || '-'}</span>
        </div>
    );
};