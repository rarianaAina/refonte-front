interface LanguageSelectorProps {
  language: 'fr' | 'en';
  onChange: (lang: 'fr' | 'en') => void;
}

export const LanguageSelector = ({ language, onChange }: LanguageSelectorProps) => {
  return (
    <div className="language-selector">
      <img
        src={language === 'fr' ? '/flags/fr.svg' : '/flags/en.svg'}
        alt={language}
        className="flag-icon"
      />
      <select
        value={language}
        onChange={(e) => onChange(e.target.value as 'fr' | 'en')}
        className="language-dropdown"
      >
        <option value="fr">Français</option>
        <option value="en">English</option>
      </select>
    </div>
  );
};
