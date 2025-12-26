import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';

export const ForgotPassword = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    matricule: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <img src="/Logo RADIAN.png" alt="Radian Logo" className="logo" />
      </div>

      <div className="login-right">
        <div className="login-card">
          <h1>{t.forgotPassword.title}</h1>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>{t.forgotPassword.user}</label>
              <input
                type="text"
                placeholder={t.forgotPassword.userPlaceholder}
                value={formData.matricule}
                onChange={(e) => setFormData({ ...formData, matricule: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>{t.forgotPassword.newPassword}</label>
              <input
                type="password"
                value={formData.newPassword}
                onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>{t.forgotPassword.confirmPassword}</label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-submit">
                {t.forgotPassword.validate}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
