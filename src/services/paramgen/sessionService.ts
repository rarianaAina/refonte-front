import type { CreateSessionConfig, SessionConfig } from '../../types/paramgen/parametresTypes';
import { API_BASE_URL } from '../../lib/api';

export const sessionService = {
  async getSession(): Promise<SessionConfig> {
    const response = await fetch(`${API_BASE_URL}/parametre-session/session-config`);
    if (!response.ok) throw new Error('Erreur lors de la récupération des paramètres session');
    return response.json();
  },

  async saveSession(data: CreateSessionConfig): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/parametre-session/set-session-config`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      // Essayer de récupérer le message d'erreur de l'API
      let errorMessage = 'Erreur lors de la sauvegarde des paramètres session';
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
  }
};