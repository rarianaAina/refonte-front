import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';
import { LanguageSelector } from './LanguageSelector';

export const Login = () => {
  const { t, language, changeLanguage } = useTranslation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    matricule: '',
    profile: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  const handleWindowsLogin = () => {
    navigate('/dashboard');
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <img src="/Logo RADIAN.png" alt="Radian Logo" className="logo" />
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="login-header">
            <h1>{t.login.title}</h1>
            <LanguageSelector language={language} onChange={changeLanguage} />
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>{t.login.user}</label>
              <input
                type="text"
                placeholder={t.login.userPlaceholder}
                value={formData.matricule}
                onChange={(e) => setFormData({ ...formData, matricule: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>{t.login.profile}</label>
              <select
                value={formData.profile}
                onChange={(e) => setFormData({ ...formData, profile: e.target.value })}
              >
                <option value="">{t.login.profilePlaceholder}</option>
                <option value="admin">Administrateur</option>
                <option value="user">Utilisateur</option>
              </select>
            </div>

            <div className="form-group">
              <label>{t.login.password}</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            <div className="login-links">
              <a href="#" onClick={() => navigate('/change-password')}>
                {t.login.changePassword}
              </a>
              <a href="#" onClick={() => navigate('/forgot-password')}>
                {t.login.forgotPassword}
              </a>
            </div>

            <div className="login-buttons">
              <button type="button" onClick={handleWindowsLogin} className="btn-windows">
                {t.login.windowsLogin}
              </button>
              <button type="submit" className="btn-enter">
                {t.login.enter}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
