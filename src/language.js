import { useEffect, useState } from 'react';

export const getLanguage = () => {
  try {
    return localStorage.getItem('documentation-language') === 'roman-urdu' ? 'roman-urdu' : 'english';
  } catch {
    return 'english';
  }
};

export function useLanguage() {
  const [language, setLanguageState] = useState(getLanguage);

  useEffect(() => {
    const sync = () => setLanguageState(getLanguage());
    window.addEventListener('turbex-language-change', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('turbex-language-change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const setLanguage = nextLanguage => {
    const value = nextLanguage === 'roman-urdu' ? 'roman-urdu' : 'english';
    localStorage.setItem('documentation-language', value);
    setLanguageState(value);
    window.dispatchEvent(new Event('turbex-language-change'));
  };

  return [language, setLanguage];
}
