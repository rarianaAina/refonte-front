import type { AuthentificationConfig } from '../../types/paramgen/parametresTypes';
import { API_BASE_URL } from '../../lib/api';

export const authentificationService = {
  async getAuthentification(): Promise<AuthentificationConfig> {
    console.log('Here');
    const response = await fetch(`${API_BASE_URL}/parametre-mdp/mdp-config`);
    console.log(response);
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des paramètres d\'authentification');
    }
    const data = await response.json();

    // Adapter la structure plate de l'API à votre type imbriqué
    return {
      id: data.id || 0,
      activeDirectory: {
        active: false,
        domaine: '',
        serveur: '',
        portLdap: 389,
        utilisateurLdap: '',
        motDePasseLdap: ''
      },
      politiqueMotDePasse: {
        validiteMois: data.validiteMois || 90,
        exigerMinuscule: data.exigerMinuscule ?? true,
        exigerMajuscule: data.exigerMajuscule ?? false,
        exigerChiffre: data.exigerChiffre ?? true,
        exigerSpecial: data.exigerSpecial ?? false,
        longueurMin: data.longueurMin || 8,
        longueurMax: data.longueurMax || 14,
        caractereAutorise: data.caractereAutorise || ''
      }
    };
  },

  async saveAuthentification(data: AuthentificationConfig): Promise<AuthentificationConfig> {
    // Pour la sauvegarde, il faut adapter la structure inverse
    const dataToSave = {
      id: data.id,
      validiteMois: data.politiqueMotDePasse.validiteMois,
      longueurMin: data.politiqueMotDePasse.longueurMin,
      longueurMax: data.politiqueMotDePasse.longueurMax,
      exigerMajuscule: data.politiqueMotDePasse.exigerMajuscule,
      exigerMinuscule: data.politiqueMotDePasse.exigerMinuscule,
      exigerChiffre: data.politiqueMotDePasse.exigerChiffre,
      exigerSpecial: data.politiqueMotDePasse.exigerSpecial,
      caractereAutorise: data.politiqueMotDePasse.caractereAutorise
    };

    const response = await fetch(`${API_BASE_URL}/parametre-mdp/set-mdp-config`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dataToSave),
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