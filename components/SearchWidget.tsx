import React, { useState } from 'react';
import { Search, Calendar, Users, MapPin, Package } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTravel } from '../contexts/TravelContext';
import { TRANSLATIONS } from '../constants';

interface SearchWidgetProps {
  onSearch?: (searchData: any) => void;
}

const SearchWidget: React.FC<SearchWidgetProps> = ({ onSearch }) => {
  const { setFilters, language } = useTravel();
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [travelers, setTravelers] = useState({ adults: 2, children: 0 });

  const handleSearch = () => {
    if (destination.trim()) {
      setFilters(prev => ({
        ...prev,
        search: destination.trim(),
      }));
    }

    setTimeout(() => {
      const packagesSection = document.querySelector('.container.mx-auto.px-4.py-12');
      if (packagesSection) {
        packagesSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);

    if (onSearch) {
      onSearch({ destination, departureDate, travelers });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-5xl mx-auto"
    >
      <div className="bg-white dark:bg-gray-800 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* Header */}
        <div className="bg-gray-50 dark:bg-gray-900 px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <Package size={20} className="text-brand-purple" />
            <h3 className="font-bold text-gray-900 dark:text-white">
              {language === 'hi' ? 'यात्रा पैकेज खोजें' : 'Search Travel Packages'}
            </h3>
          </div>
        </div>

        {/* Search Form */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Destination */}
            <div className="lg:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {language === 'hi' ? 'कहाँ जाना है?' : 'Where to?'}
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={language === 'hi' ? 'गंतव्य खोजें (जैसे कश्मीर, गोवा)...' : 'Search destinations (e.g., Kashmir, Goa, Ladakh)...'}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-brand-purple focus:border-transparent outline-none placeholder-gray-400 dark:placeholder-gray-500"
                />
              </div>
            </div>

            {/* Departure Date */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {language === 'hi' ? 'प्रस्थान तिथि' : 'Departure Date'}
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-brand-purple focus:border-transparent outline-none"
                />
              </div>
            </div>

            {/* Travelers */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {language === 'hi' ? 'यात्री' : 'Travelers'}
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  readOnly
                  value={`${travelers.adults + travelers.children} ${language === 'hi' ? 'यात्री' : (travelers.adults + travelers.children === 1 ? 'Traveler' : 'Travelers')}`}
                  onClick={() => {
                    const adults = prompt(language === 'hi' ? 'वयस्कों की संख्या:' : 'Number of Adults:', travelers.adults.toString());
                    const children = prompt(language === 'hi' ? 'बच्चों की संख्या:' : 'Number of Children:', travelers.children.toString());
                    if (adults && !isNaN(parseInt(adults))) {
                      setTravelers(prev => ({
                        ...prev,
                        adults: Math.max(1, parseInt(adults)),
                        children: children && !isNaN(parseInt(children)) ? parseInt(children) : prev.children,
                      }));
                    }
                  }}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-brand-purple focus:border-transparent outline-none cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Search Button */}
          <button
            onClick={handleSearch}
            className="w-full mt-6 bg-gradient-to-r from-purple-600 to-orange-500 text-white py-4 rounded-lg font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg"
          >
            <Search size={22} />
            {language === 'hi' ? 'पैकेज खोजें' : 'Search Packages'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default SearchWidget;
