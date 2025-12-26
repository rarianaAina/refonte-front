import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';
import { LanguageSelector } from './LanguageSelector';

interface HeaderProps {
  userName?: string;
  userRole?: string;
  society?: string;
  onToggleSidebar?: () => void;
  isSidebarVisible?: boolean;
}

export const Header = ({
  userName = 'Nom de l\'utilisateur',
  userRole = 'Administrateur',
  society = 'SOCIETE',
  onToggleSidebar,
  isSidebarVisible = true
}: HeaderProps) => {
  const { t, language, changeLanguage } = useTranslation();
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <header className="app-header">
      <div className="header-left">
        <button
          className="sidebar-toggle"
          onClick={onToggleSidebar}
          aria-label={isSidebarVisible ? 'Masquer le sidebar' : 'Afficher le sidebar'}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
          </svg>
        </button>
        <img src="/Logo RADIAN.png" alt="Radian" className="header-logo" />
        <span className="header-brand">Radian</span>
      </div>

      <div className="header-center">
        <h2>{t.header.welcome}</h2>
        <div className="header-info">
          <span className="user-role">{userRole}</span>
          <span className="society-info">{t.header.society} : {society}</span>
        </div>
      </div>

      <div className="header-right">
        <LanguageSelector language={language} onChange={changeLanguage} />

        <div className="user-menu">
          <div className="user-avatar">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="20" fill="#00A8E8" />
              <path d="M20 20C23.3137 20 26 17.3137 26 14C26 10.6863 23.3137 8 20 8C16.6863 8 14 10.6863 14 14C14 17.3137 16.6863 20 20 20Z" fill="white" />
              <path d="M20 22C13.3726 22 8 25.134 8 29V32H32V29C32 25.134 26.6274 22 20 22Z" fill="white" />
            </svg>
          </div>
          <div className="user-dropdown">
            <div className="dropdown-content">
              <span className="user-name">{userName}</span>
              <button onClick={handleLogout} className="btn-logout">
                {t.header.logout}
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M3 3h8v2H5v10h6v2H3V3zm10 4l5 5-5 5v-3H7v-4h6V7z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};