import React, { useState, useEffect } from 'react';
import { useTranslation } from '../../../../hooks/useTranslation';
import { useEmail } from '../../../../hooks/paramgen/useEmail';
import { Button } from '../../common/Button';
import type { EmailConfig, CreateEmailConfig } from '../../../../types/paramgen/parametresTypes';

const EmailSection: React.FC = () => {
    const { t } = useTranslation();
    const { data, loading, error, saving, testing, saveData, testConnection } = useEmail();
    const [localData, setLocalData] = useState<EmailConfig>({
        id: 0,
        host: "",
        port: 0,
        enableSsl: true,
        username: "",
        password: "",
        domaine: "",
        emailGenerique: "",
    });
    const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

    useEffect(() => {
        if (data) {
            setLocalData(data);
        }
    }, [data]);

    // Fonction pour tester la connexion SMTP
    const handleTestConnection = async () => {
        setTestResult(null);

        // Validation des champs requis
        if (!localData.host || !localData.port || !localData.username || !localData.password) {
            setTestResult({
                success: false,
                message: t.parametresGeneraux.errorRequiredFields
            });
            return;
        }

        const result = await testConnection({
            host: localData.host,
            port: localData.port,
            enableSsl: localData.enableSsl,
            username: localData.username,
            password: localData.password,
        });

        setTestResult(result);
    };

    const handleSave = async () => {
        const dataToSave: CreateEmailConfig = {
            host: localData.host,
            port: localData.port,
            enableSsl: localData.enableSsl,
            username: localData.username,
            password: localData.password,
            domaine: localData.domaine,
            emailGenerique: localData.emailGenerique,
        };

        const success = await saveData(dataToSave);
        if (success) {
            alert(t.parametresGeneraux.successSave);
            setTestResult(null);
        }
    };

    const handleCancel = () => {
        if (data) {
            setLocalData(data);
        }
        setTestResult(null);
    };

    if (loading) return <div className="loading">{t.common.loading}</div>;
    if (error) return <div className="error-message">{t.common.error}: {error}</div>;

    return (
        <div className="section-container">
            <h2>{t.parametresGeneraux.ongletEmail}</h2>

            <div className="form-vertical">
                <div className="form-group">
                    <label htmlFor="host">{t.parametresGeneraux.labelServeurSMTP} *</label>
                    <input
                        type="text"
                        id="host"
                        value={localData.host}
                        onChange={(e) => setLocalData(prev => ({
                            ...prev,
                            host: e.target.value
                        }))}
                        placeholder="smtp.example.com"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="port">{t.parametresGeneraux.labelPortSMTP} *</label>
                    <input
                        type="number"
                        id="port"
                        value={localData.port}
                        onChange={(e) => setLocalData(prev => ({
                            ...prev,
                            port: parseInt(e.target.value) || 0
                        }))}
                        min="0"
                        max="65535"
                        placeholder="587"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="username">{t.parametresGeneraux.labelNomUtilisateur} *</label>
                    <input
                        type="text"
                        id="username"
                        value={localData.username}
                        onChange={(e) => setLocalData(prev => ({
                            ...prev,
                            username: e.target.value
                        }))}
                        placeholder="votre@email.com"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">{t.parametresGeneraux.labelMotDePasse} *</label>
                    <input
                        type="password"
                        id="password"
                        value={localData.password}
                        onChange={(e) => setLocalData(prev => ({
                            ...prev,
                            password: e.target.value
                        }))}
                        placeholder={t.parametresGeneraux.passwordPlaceholder}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="domaine">{t.parametresGeneraux.labelDomaine}</label>
                    <input
                        type="text"
                        id="domaine"
                        value={localData.domaine}
                        onChange={(e) => setLocalData(prev => ({
                            ...prev,
                            domaine: e.target.value
                        }))}
                        placeholder="example.com"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="emailGenerique">{t.parametresGeneraux.labelEmailExpediteurGenerique}</label>
                    <input
                        type="email"
                        id="emailGenerique"
                        value={localData.emailGenerique}
                        onChange={(e) => setLocalData(prev => ({
                            ...prev,
                            emailGenerique: e.target.value
                        }))}
                        placeholder="noreply@example.com"
                    />
                </div>

                <div className="form-group">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={localData.enableSsl}
                            onChange={(e) => setLocalData(prev => ({
                                ...prev,
                                enableSsl: e.target.checked
                            }))}
                        />
                        {t.parametresGeneraux.labelAvecauthentification}
                    </label>
                </div>

                {/* Section test de connexion */}
                <div className="test-connection-section">
                    <Button
                        variant="secondary"
                        onClick={handleTestConnection}
                        disabled={testing || saving}
                        loading={testing}
                    >
                        {testing ? t.parametresGeneraux.testingConnection : t.parametresGeneraux.boutonTest}
                    </Button>

                    {/* Affichage du résultat du test */}
                    {testResult && (
                        <div className={`test-result ${testResult.success ? 'success' : 'error'}`}>
                            {testResult.success ? '✅' : '❌'} {testResult.message}
                        </div>
                    )}
                </div>
            </div>

            <div className="section-actions">
                <Button
                    variant="primary"
                    onClick={handleSave}
                    disabled={saving || testing}
                    loading={saving}
                >
                    {saving ? t.common.saving : t.common.enregistrer}
                </Button>
                <Button
                    variant="outline"
                    onClick={handleCancel}
                    disabled={saving || testing}
                >
                    {t.common.annuler}
                </Button>
            </div>
        </div>
    );
};

export default EmailSection;