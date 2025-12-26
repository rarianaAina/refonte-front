import { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { Button } from '../parametres/common/Button';
import '../../styles/data-table.css';

// Types génériques
export interface Column<T> {
    key: string;
    label: string;
    render?: (value: any, item: T) => React.ReactNode;
    sortable?: boolean;
}

export interface Action<T> {
    label: string;
    variant: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline';
    onClick: (item: T) => void;
    disabled?: (item: T) => boolean;
    icon?: string;
}

interface DataTableProps<T> {
    title: string;
    data: T[];
    columns: Column<T>[];
    actions?: Action<T>[];
    loading: boolean;
    saving: boolean;
    error: string | null;
    onRefresh: () => Promise<void>;
    onCreateNew?: () => void;
    createButtonLabel?: string;
    showEntriesSelector?: boolean;
    showPagination?: boolean;
}

export const DataTable = <T,>({
    title,
    data,
    columns,
    actions,
    loading,
    saving,
    error,
    onRefresh,
    onCreateNew,
    createButtonLabel,
    showEntriesSelector = true,
    showPagination = true
}: DataTableProps<T>) => {
    const { t } = useTranslation();
    const [entriesPerPage, setEntriesPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    // Pagination
    const startIndex = (currentPage - 1) * entriesPerPage;
    const endIndex = startIndex + entriesPerPage;
    const currentData = data.slice(startIndex, endIndex);
    const totalPages = Math.ceil(data.length / entriesPerPage);

    const handleCreateNew = () => {
        if (onCreateNew) {
            onCreateNew();
        }
    };

    const renderCell = (item: T, column: Column<T>) => {
        const value = (item as any)[column.key];

        if (column.render) {
            return column.render(value, item);
        }

        return value;
    };

    if (loading) {
        return (
            <div className="data-table-container">
                <div className="loading">
                    <div className="loading-spinner"></div>
                    {t.common.loading}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="data-table-container">
                <div className="error-message">
                    {t.common.error}: {error}
                    <Button variant="primary" onClick={() => onRefresh()}>
                        {t.common.retry}
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="data-table-container">
            <div className="header-actions">
                <h1>{title}</h1>
                {onCreateNew && (
                    <Button
                        variant="primary"
                        onClick={handleCreateNew}
                        disabled={saving}
                        loading={saving}
                    >
                        {createButtonLabel || t.common.new}
                    </Button>
                )}
            </div>

            <div className="table-container">
                {showEntriesSelector && (
                    <div className="table-header">
                        <div className="entries-selector">
                            <span>{t.common.show}</span>
                            <select
                                value={entriesPerPage}
                                onChange={(e) => {
                                    setEntriesPerPage(Number(e.target.value));
                                    setCurrentPage(1);
                                }}
                            >
                                <option value={10}>10</option>
                                <option value={25}>25</option>
                                <option value={50}>50</option>
                                <option value={100}>100</option>
                            </select>
                            <span>{t.common.entries}</span>
                        </div>
                    </div>
                )}

                <table className="data-table">
                    <thead>
                        <tr>
                            {columns.map((column) => (
                                <th key={column.key}>
                                    {column.label}
                                </th>
                            ))}
                            {actions && actions.length > 0 && (
                                <th>{t.common.actions}</th>
                            )}
                        </tr>
                    </thead>
                    <tbody>
                        {currentData.map((item, index) => (
                            <tr key={index}>
                                {columns.map((column) => (
                                    <td key={column.key}>
                                        {renderCell(item, column)}
                                    </td>
                                ))}
                                {actions && actions.length > 0 && (
                                    <td className="actions">
                                        {actions.map((action, actionIndex) => (
                                            <Button
                                                key={actionIndex}
                                                variant={action.variant}
                                                size="sm"
                                                onClick={() => action.onClick(item)}
                                                disabled={action.disabled ? action.disabled(item) : saving}
                                                title={action.label}
                                            >
                                                {action.label}
                                            </Button>
                                        ))}
                                    </td>
                                )}
                            </tr>
                        ))}
                        {currentData.length === 0 && (
                            <tr>
                                <td colSpan={columns.length + (actions ? 1 : 0)} className="no-data">
                                    {t.common.noData}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                {showPagination && (
                    <div className="table-footer">
                        <div className="entries-info">
                            {t.common.showing} {startIndex + 1} {t.common.to} {Math.min(endIndex, data.length)} {t.common.of} {data.length} {t.common.entries}
                        </div>
                        <div className="pagination">
                            <Button
                                variant="outline"
                                size="sm"
                                disabled={currentPage === 1 || saving}
                                onClick={() => setCurrentPage(currentPage - 1)}
                            >
                                {t.common.previous}
                            </Button>
                            <span>{t.common.page} {currentPage}</span>
                            <Button
                                variant="outline"
                                size="sm"
                                disabled={currentPage === totalPages || saving || data.length === 0}
                                onClick={() => setCurrentPage(currentPage + 1)}
                            >
                                {t.common.next}
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            {saving && (
                <div className="saving-indicator">
                    {t.common.updating}
                </div>
            )}
        </div>
    );
};