import { createContext, useState, useContext, type ReactNode } from 'react';
import it from '../locales/it.json';
//import de from '../locales/de.json';
import es from '../locales/es.json';
import en from '../locales/en.json';


type TranslationType = typeof it;
type LanguageType = 'it'  | 'es' | 'en'; 

// interface LangContextInterface {
//   locale: LanguageType;
//   t: (key: keyof TranslationType) => string;
//   changeLanguage: (lang: LanguageType) => void;
// }

interface LangContextInterface {
  locale: LanguageType;
  t: (key: string) => string; // Cambiado de 'keyof TranslationType' a 'string'
  changeLanguage: (lang: LanguageType) => void;
}

const LangContext = createContext<LangContextInterface | null>(null);
const dictionary: Record<LanguageType, TranslationType> = { it, es, en };

export function LangProvider({ children }: { children: ReactNode }) {
 // const [locale, setLocale] = useState<LanguageType>('it');
 const[locale, setLocale]= useState<LanguageType>(()=>{
const savedLanguage =localStorage.getItem('portfolio_lang');
//return (savedLanguage === 'it' || savedLanguage === 'de') ? savedLanguage:'it';
//esto es para que si no hay nada en el localstorage se ponga por defecto en español
return (savedLanguage === 'es' || savedLanguage === 'en' || savedLanguage === 'it') 
  ? (savedLanguage as LanguageType) 
  : 'es';

 });


  const changeLanguage = (lang: LanguageType) => {
    setLocale(lang);
    localStorage.setItem('portfolio_lang', lang);
  };

  // const t = (key: keyof TranslationType): string => {
  //   return dictionary[locale][key] || key;
  // };

   const t = (key: string): string => {
    const currentDict = dictionary[locale] as Record<string, string>;
    return currentDict[key] || key;
  };

  return (
    <LangContext.Provider value={{ locale, t, changeLanguage }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const context = useContext(LangContext);
  if (!context) {
    throw new Error('useLang debe usarse dentro de LangProvider');
  }
  return context;
}
