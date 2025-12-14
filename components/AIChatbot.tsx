import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Bot } from 'lucide-react';
import { useTravel } from '../contexts/TravelContext';
import { GoogleGenerativeAI } from '@google/generative-ai';

interface Message {
    role: 'user' | 'assistant';
    content: string;
}

// Initialize Gemini with your API key
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const AIChatbot: React.FC = () => {
    const { packages, language } = useTravel();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            role: 'assistant',
            content: language === 'hi'
                ? 'नमस्ते! 👋 मैं NomadNivaas का AI ट्रैवल असिस्टेंट हूं। आपकी यात्रा में मैं कैसे मदद कर सकता हूं?'
                : 'Welcome to NomadNivaas! 👋 I\'m your AI travel assistant powered by Gemini. How can I help you plan your trip today?'
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Build context about available packages
    const buildPackageContext = () => {
        const topPackages = packages.slice(0, 10);
        if (topPackages.length === 0) return 'We have packages for Kashmir, Goa, Ladakh, Kerala, Himachal, Rajasthan, Uttarakhand.';
        return topPackages.map(p =>
            `${p.title}: ${p.durationDays} days, ₹${p.priceBase}, ${p.region}`
        ).join('; ');
    };

    // Smart response generator based on user query
    const generateSmartResponse = (userMessage: string): string => {
        const query = userMessage.toLowerCase();

        // Hyderabad-related queries
        if (query.includes('hyderabad') || query.includes('हैदराबाद')) {
            return language === 'hi'
                ? 'हैदराबाद एक शानदार शहर है! 🕌 चार मीनार, Ramoji Film City, और Golconda Fort देखें। हालांकि हमारे पास अभी हैदराबाद पैकेज नहीं है, लेकिन आप South India के लिए Kerala या Andaman पैकेज देख सकते हैं!'
                : 'Hyderabad is a wonderful city! 🕌 While we don\'t have Hyderabad-specific packages right now, you can explore our South India options like Kerala backwaters starting at ₹16,999 or beautiful Andaman beaches!';
        }

        // Kashmir queries
        if (query.includes('kashmir') || query.includes('कश्मीर') || query.includes('srinagar')) {
            return language === 'hi'
                ? 'कश्मीर एक खूबसूरत जगह है! 🏔️ हमारे पास Dal Lake शिकारा राइड, Gulmarg गोंडोला, और Pahalgam वैली के पैकेज हैं। ₹24,271 से शुरू! "Book Now" पर क्लिक करें।'
                : 'Kashmir is absolutely stunning! 🏔️ I recommend our Srinagar Getaway package - includes Dal Lake shikara ride, Gulmarg Gondola, and Pahalgam valley. Starting at ₹24,271 for 4 days! Click "Book Now" to reserve.';
        }

        // Goa/Beach queries  
        if (query.includes('goa') || query.includes('beach') || query.includes('गोवा') || query.includes('बीच')) {
            return language === 'hi'
                ? 'गोवा बीच और पार्टी के लिए परफेक्ट है! 🏖️ Calangute, Baga, और Anjuna बीच के पास स्टे। पैकेज ₹5,580 से शुरू!'
                : 'Goa is perfect for beaches and nightlife! 🏖️ Our packages include stays near Calangute, Baga, and Anjuna beaches. Starting from ₹5,580!';
        }

        // Ladakh/Adventure queries
        if (query.includes('ladakh') || query.includes('adventure') || query.includes('लद्दाख') || query.includes('एडवेंचर')) {
            return language === 'hi'
                ? 'लद्दाख सच में अद्भुत है! 🏍️ Pangong Lake, Nubra Valley, Khardung La Pass - सब कुछ! 7 दिन का पैकेज ₹32,999 से।'
                : 'Ladakh is breathtaking! 🏍️ Our Complete Explorer package covers Pangong Lake, Nubra Valley, Khardung La Pass - 7 days starting at ₹32,999!';
        }

        // Honeymoon/Couple queries
        if (query.includes('honeymoon') || query.includes('couple') || query.includes('romantic') || query.includes('हनीमून') || query.includes('रोमांटिक')) {
            return language === 'hi'
                ? 'हनीमून के लिए Kashmir और Shimla-Manali बेस्ट हैं! 💑 रोमांटिक शिकारा राइड, स्नो, और खूबसूरत नज़ारे। ₹24,000 से पैकेज।'
                : 'For honeymoon, I highly recommend Kashmir or Shimla-Manali! 💑 Romantic shikara rides, snow-capped mountains, and beautiful valleys. Packages from ₹24,000!';
        }

        // Budget queries
        if (query.includes('budget') || query.includes('cheap') || query.includes('सस्ता') || query.includes('बजट') || query.includes('low price')) {
            return language === 'hi'
                ? 'बजट में? 💰 Rishikesh Adventure Camp ₹8,999 में - राफ्टिंग, कैंपिंग, Ganga Aarti! Rajasthan ₹4,999 से!'
                : 'Looking for budget options? 💰 Rishikesh Adventure Camp at ₹8,999 - includes rafting, camping! Rajasthan starting from just ₹4,999!';
        }

        // Kerala queries
        if (query.includes('kerala') || query.includes('केरला') || query.includes('backwater')) {
            return language === 'hi'
                ? 'केरला "God\'s Own Country" है! 🌴 बैकवाटर क्रूज़, Ayurvedic स्पा, और चाय बागान। ₹16,999 से पैकेज!'
                : 'Kerala is "God\'s Own Country"! 🌴 Experience amazing backwater cruises, Ayurvedic spa treatments, and tea plantations. Packages from ₹16,999!';
        }

        // Rajasthan queries
        if (query.includes('rajasthan') || query.includes('राजस्थान') || query.includes('jaipur') || query.includes('udaipur')) {
            return language === 'hi'
                ? 'राजस्थान रॉयल हेरिटेज के लिए बेस्ट है! 🏰 महल, किले, और डेज़र्ट सफारी। ₹4,999 से शुरू!'
                : 'Rajasthan is perfect for royal heritage! 🏰 Majestic palaces, forts, and desert safaris. Starting from just ₹4,999!';
        }

        // Hello/Hi greetings
        if (query.includes('hello') || query.includes('hi') || query.includes('hey') || query.includes('नमस्ते')) {
            return language === 'hi'
                ? 'नमस्ते! 👋 मैं आपकी यात्रा प्लान करने में मदद करूंगा। आप कहाँ जाना चाहते हैं? Kashmir, Goa, Ladakh, Kerala, या Rajasthan?'
                : 'Hello! 👋 I\'d love to help plan your trip! Where would you like to go? We have amazing packages for Kashmir, Goa, Ladakh, Kerala, and Rajasthan!';
        }

        // Trip/Travel queries
        if (query.includes('trip') || query.includes('travel') || query.includes('package') || query.includes('यात्रा') || query.includes('ट्रिप')) {
            return language === 'hi'
                ? 'बढ़िया! 🌍 हमारे पास 50+ पैकेज हैं। आपको किस तरह की यात्रा चाहिए? बीच (Goa), पहाड़ (Kashmir/Ladakh), या हेरिटेज (Rajasthan)?'
                : 'Great! 🌍 We have 50+ packages. What type of trip are you looking for? Beach (Goa), Mountains (Kashmir/Ladakh), or Heritage (Rajasthan)?';
        }

        // Recommend queries
        if (query.includes('recommend') || query.includes('suggest') || query.includes('best') || query.includes('सुझाव')) {
            return language === 'hi'
                ? 'मेरी टॉप recommendations: 🏆\n1. Kashmir Getaway - ₹24,271 (4 दिन)\n2. Ladakh Explorer - ₹32,999 (7 दिन)\n3. Goa Beach - ₹5,580 (3 दिन)\n\nकौन सा पसंद है?'
                : 'My top recommendations: 🏆\n1. Kashmir Getaway - ₹24,271 (4 days)\n2. Ladakh Explorer - ₹32,999 (7 days)\n3. Goa Beach - ₹5,580 (3 days)\n\nWhich one interests you?';
        }

        // Price/Cost queries
        if (query.includes('price') || query.includes('cost') || query.includes('कीमत') || query.includes('₹')) {
            return language === 'hi'
                ? 'हमारी कीमतें: 💰\n• बजट: ₹4,999 से (Rajasthan)\n• मिड-रेंज: ₹15,000-25,000 (Kashmir, Kerala)\n• प्रीमियम: ₹30,000+ (Ladakh, Spiti)\n\nकौन सा बजट है आपका?'
                : 'Our price ranges: 💰\n• Budget: From ₹4,999 (Rajasthan)\n• Mid-range: ₹15,000-25,000 (Kashmir, Kerala)\n• Premium: ₹30,000+ (Ladakh, Spiti)\n\nWhat\'s your budget?';
        }

        // Yes/Ok affirmations
        if (query === 'yes' || query === 'ok' || query === 'okay' || query === 'yeah' || query.includes('हाँ')) {
            return language === 'hi'
                ? 'बढ़िया! 😊 कौन सी जगह में interest है? Kashmir, Goa, Ladakh, Kerala, या Rajasthan?'
                : 'Great! 😊 Which destination interests you? Kashmir, Goa, Ladakh, Kerala, or Rajasthan?';
        }

        // Default fallback - be helpful
        return language === 'hi'
            ? `मैं "${userMessage}" के बारे में समझ गया! 🌍 हमारे पास इन जगहों के पैकेज हैं:\n\n• Kashmir - ₹24,271 से\n• Goa - ₹5,580 से\n• Ladakh - ₹32,999 से\n• Kerala - ₹16,999 से\n• Rajasthan - ₹4,999 से\n\nकौन सी जगह में interest है?`
            : `Thanks for asking about "${userMessage}"! 🌍 Here are our popular destinations:\n\n• Kashmir - From ₹24,271\n• Goa - From ₹5,580\n• Ladakh - From ₹32,999\n• Kerala - From ₹16,999\n• Rajasthan - From ₹4,999\n\nWhich one would you like to explore?`;
    };

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setIsLoading(true);

        // Try Gemini SDK first
        try {
            const packageContext = buildPackageContext();
            const systemPrompt = `You are NomadNivaas AI, a friendly travel assistant for an Indian travel website.

Available packages:
${packageContext}

Guidelines:
- Be helpful and conversational (2-3 sentences max)
- Recommend destinations based on user preferences
- Mention prices in INR ₹
- For booking, tell users to click "Book Now" on the website
${language === 'hi' ? '- MUST respond in Hindi language only' : '- Respond in English'}

User message: ${userMessage}`;

            const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
            const result = await model.generateContent(systemPrompt);
            const response = result.response;
            const text = response.text();

            if (text) {
                setMessages(prev => [...prev, { role: 'assistant', content: text }]);
                setIsLoading(false);
                return;
            }
        } catch (error) {
            console.log('Gemini SDK error:', error);
        }

        // Use smart fallback
        const smartResponse = generateSmartResponse(userMessage);
        setMessages(prev => [...prev, { role: 'assistant', content: smartResponse }]);
        setIsLoading(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const quickActions = language === 'hi'
        ? ['कश्मीर ट्रिप', 'हनीमून पैकेज', 'बजट में']
        : ['Kashmir trip', 'Honeymoon package', 'Budget options'];

    return (
        <>
            {/* Floating Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-purple-600 to-orange-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300"
                    aria-label="Open AI Chat"
                >
                    <Sparkles size={24} />
                    <span className="absolute -top-1 -right-1 bg-green-500 w-3 h-3 rounded-full animate-ping"></span>
                    <span className="absolute -top-1 -right-1 bg-green-500 w-3 h-3 rounded-full"></span>
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-48px)] bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-purple-600 to-orange-500 text-white p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="bg-white/20 p-2 rounded-xl">
                                <Bot size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold">NomadNivaas AI</h3>
                                <p className="text-xs text-white/80">Powered by Gemini</p>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full">
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="h-80 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-800">
                        {messages.map((msg, i) => (
                            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${msg.role === 'user'
                                    ? 'bg-purple-600 text-white rounded-br-md'
                                    : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white border border-gray-200 dark:border-gray-600 rounded-bl-md shadow-sm'
                                    }`}>
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-white dark:bg-gray-700 border px-4 py-3 rounded-2xl rounded-bl-md flex items-center gap-2">
                                    <div className="flex gap-1">
                                        <span className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                        <span className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                        <span className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Actions */}
                    <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 flex gap-2 overflow-x-auto">
                        {quickActions.map(q => (
                            <button
                                key={q}
                                onClick={() => { setInput(q); }}
                                className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded-full whitespace-nowrap hover:bg-purple-100 hover:text-purple-600 transition-colors"
                            >
                                {q}
                            </button>
                        ))}
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder={language === 'hi' ? 'कुछ भी पूछें...' : 'Ask me anything...'}
                                className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-800 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-500/30 text-gray-900 dark:text-white placeholder-gray-400"
                            />
                            <button
                                onClick={handleSend}
                                disabled={!input.trim() || isLoading}
                                className="bg-purple-600 text-white p-3 rounded-xl hover:bg-purple-700 disabled:opacity-50"
                            >
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default AIChatbot;
