import React from 'react';
import { Search, MapPin } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { motion } from 'framer-motion';

interface HeroProps {
  language: Language;
}

const Hero: React.FC<HeroProps> = ({ language }) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax-like scale */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 z-0"
      >
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url('https://picsum.photos/seed/travelhero/1920/1080')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-6xl font-display font-bold text-white mb-4 drop-shadow-lg"
        >
          {t.heroTitle}
        </motion.h1>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-lg md:text-2xl text-white/90 mb-8 font-light"
        >
          {t.heroSubtitle}
        </motion.p>

        {/* Search Bar */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-white/95 backdrop-blur-sm p-2 rounded-full shadow-2xl flex items-center max-w-2xl mx-auto"
        >
          <div className="pl-4 text-gray-400">
            <MapPin size={20} />
          </div>
          <input 
            type="text" 
            placeholder={t.searchPlaceholder}
            className="flex-1 px-4 py-3 bg-transparent border-none outline-none text-gray-800 placeholder-gray-500"
          />
          <button className="bg-brand-orange text-white p-3 rounded-full hover:bg-orange-600 transition-colors">
            <Search size={20} />
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;