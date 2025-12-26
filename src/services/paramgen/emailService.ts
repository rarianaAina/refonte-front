import type { EmailConfig, CreateEmailConfig } from '../../types/paramgen/parametresTypes';
import { API_BASE_URL } from '../../lib/api';

export const emailService = {
    async getEmail(): Promise<EmailConfig> {
        const response = await fetch(`${API_BASE_URL}/parametre-email/email-config`);
        if (!response.ok) throw new Error('Erreur lors de la récupération des paramètres email');
        return response.json();
    },

    async saveEmail(data: CreateEmailConfig): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/parametre-email/set-email-config`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            let errorMessage = 'Erreur lors de la sauvegarde des paramètres email';
            try {
                const errorText = await response.text();
                if (errorText) errorMessage = errorText;
            } catch {
                // Si même le texte ne peut être lu, on garde le message par défaut
            }
            throw new Error(errorMessage);
        }

        // Vérifier si la réponse contient du contenu avant de tenter de la parser
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            return response.json();
        } else {
            // Si ce n'est pas du JSON, on retourne simplement void
            return;
        }
    },

    async testConnection(config: {
        host: string;
        port: number;
        enableSsl: boolean;
        username: string;
        password: string;
    }): Promise<{ success: boolean; message: string }> {
        const response = await fetch(`${API_BASE_URL}/parametre-email/test-email`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(config),
        });

        if (!response.ok) {
            let errorMessage = 'Erreur lors du test de connexion';
            try {
                const errorData = await response.json();
                errorMessage = errorData.message || errorMessage;
            } catch {
                try {
                    const errorText = await response.text();
                    if (errorText) errorMessage = errorText;
                } catch {
                    // Message par défaut conservé
                }
            }
            throw new Error(errorMessage);
        }

        return response.json();
    }
};