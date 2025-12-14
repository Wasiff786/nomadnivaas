import React, { useState } from 'react';
import { Sparkles, Loader2, MapPin } from 'lucide-react';
import { Language, AIRecommendation } from '../types';
import { TRANSLATIONS } from '../constants';
import { getTravelRecommendation } from '../services/geminiService';
import { motion, AnimatePresence } from 'framer-motion';

interface AIRecommenderProps {
  language: Language;
}

const AIRecommender: React.FC<AIRecommenderProps> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const [vibe, setVibe] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIRecommendation | null>(null);

  const handleGetSuggestion = async () => {
    if (!vibe.trim()) return;
    setLoading(true);
    setResult(null);
    const recommendation = await getTravelRecommendation(vibe, language);
    setResult(recommendation);
    setLoading(false);
  };

  return (
    <section className="py-16 px-4 bg-brand-sand/30 dark:bg-brand-dark/50">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Input */}
        <div className="p-8 md:w-1/2 flex flex-col justify-center">
          <div className="flex items-center space-x-2 mb-4">
            <Sparkles className="text-brand-orange" size={24} />
            <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white">{t.aiVibe}</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-300 mb-6">{t.aiPrompt}</p>
          
          <div className="relative mb-4">
            <textarea
              value={vibe}
              onChange={(e) => setVibe(e.target.value)}
              placeholder="e.g., Adventure in mountains, spicy food..."
              className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-brand-teal outline-none resize-none h-32 text-gray-800 dark:text-white"
            />
          </div>

          <button
            onClick={handleGetSuggestion}
            disabled={loading || !vibe}
            className="w-full bg-brand-teal text-white py-3 rounded-xl font-medium hover:bg-brand-dark transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
            <span>{t.aiButton}</span>
          </button>
        </div>

        {/* Right Side: Result */}
        <div className="md:w-1/2 bg-gradient-to-br from-brand-teal to-brand-dark p-8 text-white flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-brand-orange rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
          
          <AnimatePresence mode='wait'>
            {result ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="relative z-10"
              >
                <div className="flex items-center space-x-2 text-brand-orange mb-2">
                  <MapPin size={20} />
                  <span className="text-sm font-bold uppercase tracking-wider">Top Pick</span>
                </div>
                <h3 className="text-3xl font-display font-bold mb-4">{result.destination}</h3>
                <p className="text-white/80 mb-6 leading-relaxed">{result.reason}</p>
                <div>
                  <h4 className="font-bold mb-2 text-sm opacity-90">Suggested Activities:</h4>
                  <ul className="space-y-2">
                    {result.suggestedActivities.map((act, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-sm text-white/70">
                        <span className="w-1.5 h-1.5 bg-brand-orange rounded-full"></span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center text-center opacity-60"
              >
                <Sparkles size={48} className="mb-4 text-white/40" />
                <p>Use Gemini AI to find your perfect travel destination.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default AIRecommender;