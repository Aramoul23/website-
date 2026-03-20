import React, { useState, useEffect, createContext, useContext } from 'react';

const I18nContext = createContext();

export const I18nProvider = ({ children }) => {
    const [lang, setLang] = useState('fr');
    const [translations, setTranslations] = useState({});

    useEffect(() => {
        let savedLang = 'fr';
        try {
            savedLang = localStorage.getItem('lang') || 'fr';
        } catch (e) { }
        changeLang(savedLang);
    }, []);

    const changeLang = async (newLang) => {
        try {
            const res = await fetch(`/locales/${newLang}.json`);
            if (res.ok) {
                const data = await res.json();
                setTranslations(data);
                setLang(newLang);
                try {
                    localStorage.setItem('lang', newLang);
                } catch (e) { }

                document.documentElement.lang = newLang;
                document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
            }
        } catch (error) {
            console.error('Failed to load translations:', error);
        }
    };

    const t = (key) => translations[key] || key;

    return (
        <I18nContext.Provider value={{ lang, changeLang, t }}>
            {children}
        </I18nContext.Provider>
    );
};

export const useI18n = () => useContext(I18nContext);
