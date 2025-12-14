import React, { useState, useEffect } from 'react';
import { translateText, HINDI_TRANSLATIONS } from '../services/translationService';
import { useTravel } from '../contexts/TravelContext';

interface TranslatedTextProps {
    children: string;
    className?: string;
    as?: keyof JSX.IntrinsicElements;
}

/**
 * Component that automatically translates text based on current language
 * Usage: <T>Hello World</T> or <T as="h1">Title</T>
 */
const TranslatedText: React.FC<TranslatedTextProps> = ({ children, className, as: Component = 'span' }) => {
    const { language } = useTravel();
    const [translatedText, setTranslatedText] = useState(children);

    useEffect(() => {
        if (language === 'en') {
            setTranslatedText(children);
            return;
        }

        // Check static translations first
        if (HINDI_TRANSLATIONS[children]) {
            setTranslatedText(HINDI_TRANSLATIONS[children]);
            return;
        }

        // Use API for dynamic translation
        let isMounted = true;
        translateText(children, language).then(result => {
            if (isMounted) {
                setTranslatedText(result);
            }
        });

        return () => { isMounted = false; };
    }, [children, language]);

    return React.createElement(Component, { className }, translatedText);
};

export default TranslatedText;

// Shorthand export
export { TranslatedText as T };
