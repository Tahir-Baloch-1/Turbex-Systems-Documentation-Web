export default function LanguageSwitch({ language, setLanguage, className = '' }) {
  return (
    <div className={`language-switch page-language-switch ${className}`} aria-label="Page language">
      <button className={language === 'english' ? 'active' : ''} onClick={() => setLanguage('english')}>English</button>
      <button className={language === 'roman-urdu' ? 'active' : ''} onClick={() => setLanguage('roman-urdu')}>Roman Urdu</button>
    </div>
  );
}
