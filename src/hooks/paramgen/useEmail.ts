import { useState, useEffect } from 'react';
import type { EmailConfig, CreateEmailConfig } from '../../types/paramgen/parametresTypes';
import { emailService } from '../../services/paramgen/emailService';

export const useEmail = () => {
    const [data, setData] = useState<EmailConfig | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [saving, setSaving] = useState<boolean>(false);
    const [testing, setTesting] = useState<boolean>(false);

    const loadData = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await emailService.getEmail();
            setData(response);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    const saveData = async (saveData: CreateEmailConfig): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            await emailService.saveEmail(saveData);
            // Recharger les données après sauvegarde
            await loadData();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la sauvegarde');
            return false;
        } finally {
            setSaving(false);
        }
    };

    const testConnection = async (config: {
        host: string;
        port: number;
        enableSsl: boolean;
        username: string;
        password: string;
    }): Promise<{ success: boolean; message: string }> => {
        try {
            setTesting(true);
            setError(null);
            const result = await emailService.testConnection(config);
            return result;
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Erreur lors du test de connexion';
            setError(errorMessage);
            return {
                success: false,
                message: errorMessage
            };
        } finally {
            setTesting(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    return {
        data,
        loading,
        error,
        saving,
        testing,
        saveData,
        testConnection,
        refresh: loadData
    };
};