// Translation Service using Gemini 2.0 Flash (FREE!)
import { GoogleGenerativeAI } from '@google/generative-ai';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// Cache for translated strings to avoid repeated API calls
const translationCache: Map<string, Map<string, string>> = new Map();

/**
 * Translate text using Gemini 2.0 Flash (FREE!)
 */
export const translateText = async (text: string, targetLang: string = 'hi'): Promise<string> => {
    if (!text || targetLang === 'en') return text;

    // Check cache first
    const langCache = translationCache.get(targetLang);
    if (langCache?.has(text)) {
        return langCache.get(text)!;
    }

    // Check static translations first
    if (HINDI_TRANSLATIONS[text]) {
        return HINDI_TRANSLATIONS[text];
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const prompt = `Translate the following English text to Hindi. Only return the Hindi translation, nothing else:\n\n"${text}"`;

        const result = await model.generateContent(prompt);
        const response = result.response;
        const translatedText = response.text().trim().replace(/^["']|["']$/g, ''); // Remove quotes if any

        if (translatedText) {
            // Cache the result
            if (!translationCache.has(targetLang)) {
                translationCache.set(targetLang, new Map());
            }
            translationCache.get(targetLang)!.set(text, translatedText);
            return translatedText;
        }
    } catch (error) {
        console.error('Gemini translation error:', error);
    }

    return text;
};

/**
 * Translate multiple texts at once using Gemini
 */
export const translateBatch = async (texts: string[], targetLang: string = 'hi'): Promise<string[]> => {
    if (targetLang === 'en') return texts;

    const results: string[] = [];

    for (const text of texts) {
        const translated = await translateText(text, targetLang);
        results.push(translated);
    }

    return results;
};

/**
 * Pre-defined Hindi translations for common UI text (instant, no API call needed)
 */
export const HINDI_TRANSLATIONS: Record<string, string> = {
    // Navigation & Headers
    'Search Travel Packages': 'यात्रा पैकेज खोजें',
    'Where to?': 'कहाँ जाना है?',
    'Search destinations...': 'गंतव्य खोजें...',
    'Departure Date': 'प्रस्थान तिथि',
    'Travelers': 'यात्री',
    'Adults': 'वयस्क',
    'Children': 'बच्चे',
    'Search Packages': 'पैकेज खोजें',
    'Book Now': 'अभी बुक करें',
    'View Details': 'विवरण देखें',
    'Explore': 'एक्सप्लोर करें',

    // Hero Section
    'Discover Your Next Adventure': 'अपना अगला एडवेंचर खोजें',
    'Explore breathtaking destinations': 'अद्भुत गंतव्यों का अनुभव करें',
    'Start Your Journey': 'अपनी यात्रा शुरू करें',

    // Sections
    'Popular Destinations': 'लोकप्रिय गंतव्य',
    'Discover Amazing Destinations': 'अद्भुत गंतव्य खोजें',
    'Explore our handpicked destinations across India': 'भारत भर में हमारे चुनिंदा गंतव्यों का अन्वेषण करें',
    'Special Deals & Offers': 'विशेष डील और ऑफर',
    'Limited Time Offers': 'सीमित समय के ऑफर',
    'How It Works': 'कैसे काम करता है',
    'What Our Travelers Say': 'हमारे यात्री क्या कहते हैं',
    'Why Choose NomadNivaas?': 'NomadNivaas क्यों चुनें?',
    'Frequently Asked Questions': 'अक्सर पूछे जाने वाले प्रश्न',
    'Travel Gallery': 'यात्रा गैलरी',
    'Stay Updated with Travel Deals': 'ट्रैवल डील्स से अपडेट रहें',
    'Traveler Reviews': 'यात्री समीक्षाएं',
    'Why Choose Us': 'हमें क्यों चुनें',

    // How It Works Steps
    'Search': 'खोजें',
    'Browse through our curated collection': 'हमारे क्यूरेटेड कलेक्शन में ब्राउज़ करें',
    'Select & Customize': 'चुनें और कस्टमाइज़ करें',
    'Pick your package and personalize': 'अपना पैकेज चुनें और पर्सनलाइज़ करें',
    'Book & Pay': 'बुक करें और भुगतान करें',
    'Secure payment with instant confirmation': 'तुरंत पुष्टि के साथ सुरक्षित भुगतान',
    'Travel & Enjoy': 'यात्रा करें और आनंद लें',
    'Create unforgettable memories': 'अविस्मरणीय यादें बनाएं',

    // Benefits
    'Best Prices': 'सर्वश्रेष्ठ कीमतें',
    'Guaranteed lowest prices': 'सबसे कम कीमत की गारंटी',
    '24/7 Support': '24/7 सहायता',
    'Round the clock assistance': 'हर समय सहायता उपलब्ध',
    'Easy Booking': 'आसान बुकिंग',
    'Simple 3-step booking process': '3-चरण सरल बुकिंग',
    'Secure Payments': 'सुरक्षित भुगतान',
    '100% secure transactions': '100% सुरक्षित लेनदेन',
    'Instant Confirmation': 'तुरंत पुष्टि',
    'Real-time booking updates': 'रियल-टाइम बुकिंग अपडेट',
    'Verified Reviews': 'सत्यापित समीक्षाएं',
    'Authentic traveler feedback': 'असली यात्री फीडबैक',
    'Expert Guides': 'विशेषज्ञ गाइड',
    'Professional local guides': 'पेशेवर स्थानीय गाइड',
    'Travel Insurance': 'यात्रा बीमा',
    'Comprehensive coverage': 'व्यापक कवरेज',

    // Stats
    'Happy Travelers': 'खुश यात्री',
    'Destinations': 'गंतव्य',
    'Average Rating': 'औसत रेटिंग',
    'Years Experience': 'वर्षों का अनुभव',

    // Common
    'Days': 'दिन',
    'days': 'दिन',
    'Packages': 'पैकेज',
    'From': 'से',
    'Starting from': 'शुरू से',
    'per person': 'प्रति व्यक्ति',
    'Load More Packages': 'और पैकेज लोड करें',
    'Showing': 'दिखा रहा है',
    'of': 'में से',
    'OFF': 'छूट',
    'days left': 'दिन बाकी',
    'Save': 'बचत',

    // Regions
    'Kashmir': 'कश्मीर',
    'Goa': 'गोवा',
    'Ladakh': 'लद्दाख',
    'Kerala': 'केरल',
    'Himachal': 'हिमाचल',
    'Rajasthan': 'राजस्थान',
    'Uttarakhand': 'उत्तराखंड',
    'North East': 'उत्तर पूर्व',
    'Andaman': 'अंडमान',

    // Package Titles (common ones)
    'Srinagar Getaway': 'श्रीनगर गेटअवे',
    'Ladakh Explorer': 'लद्दाख एक्सप्लोरर',
    'Goa Beach Holiday': 'गोवा बीच हॉलिडे',
    'Kerala Backwaters': 'केरला बैकवाटर',
    'Rajasthan Heritage': 'राजस्थान हेरिटेज',

    // Profile
    'My Profile': 'मेरा प्रोफ़ाइल',
    'Personal Details': 'व्यक्तिगत विवरण',
    'My Bookings': 'मेरी बुकिंग',
    'Wishlist': 'विशलिस्ट',
    'Sign Out': 'साइन आउट',
    'Log In': 'लॉग इन',
    'Sign Up': 'साइन अप',

    // Newsletter
    'Subscribe': 'सब्सक्राइब करें',
    'Enter your email': 'ईमेल दर्ज करें',
    'Subscribe to our newsletter': 'हमारे न्यूज़लेटर को सब्सक्राइब करें',

    // Footer
    'All rights reserved': 'सर्वाधिकार सुरक्षित',
    'Open in Google Maps': 'Google Maps में खोलें',
    'Explore Packages': 'पैकेज एक्सप्लोर करें',

    // Empty States
    'No bookings found.': 'कोई बुकिंग नहीं मिली।',
    'Your wishlist is empty.': 'आपकी विशलिस्ट खाली है।',
    'Start Exploring': 'एक्सप्लोर करना शुरू करें',
    'No packages found': 'कोई पैकेज नहीं मिला',

    // FAQs
    'Search FAQs...': 'प्रश्न खोजें...',
    'Find answers to common questions': 'सामान्य प्रश्नों के उत्तर पाएं',
};

/**
 * Get translation - uses static first (instant), then Gemini API
 */
export const getTranslation = (text: string, language: string): string => {
    if (language === 'en' || !text) return text;

    // Check static translations first (instant)
    if (HINDI_TRANSLATIONS[text]) {
        return HINDI_TRANSLATIONS[text];
    }

    // Check cache
    const cached = translationCache.get(language)?.get(text);
    if (cached) return cached;

    // Trigger async translation in background
    translateText(text, language);

    return text;
};

/**
 * Hook-friendly translation function
 */
export const useTranslation = () => {
    const translate = (text: string, language: string): string => {
        return getTranslation(text, language);
    };

    return { translate, translateBatch, translateText };
};

export default { translateText, translateBatch, getTranslation, HINDI_TRANSLATIONS };
