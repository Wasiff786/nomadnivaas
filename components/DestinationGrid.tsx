import React, { useState } from 'react';
import { MapPin, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTravel } from '../contexts/TravelContext';
import { HINDI_TRANSLATIONS } from '../services/translationService';

const DestinationGrid: React.FC = () => {
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);
  const { packages, language } = useTravel();

  // Helper function for translations
  const t = (text: string) => language === 'hi' && HINDI_TRANSLATIONS[text] ? HINDI_TRANSLATIONS[text] : text;

  // Get unique destinations with their packages - now from Firestore
  const destinations = React.useMemo(() => {
    const destMap = new Map();
    packages.forEach(pkg => {
      if (!destMap.has(pkg.region)) {
        destMap.set(pkg.region, {
          name: pkg.region,
          image: pkg.image,
          packages: [pkg],
          minPrice: pkg.priceBase,
        });
      } else {
        const dest = destMap.get(pkg.region);
        dest.packages.push(pkg);
        dest.minPrice = Math.min(dest.minPrice, pkg.priceBase);
      }
    });
    return Array.from(destMap.values())
      .sort((a, b) => b.packages.length - a.packages.length)
      .slice(0, 12);
  }, [packages]);

  return (
    <section id="popular-destinations" className="py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t('Popular Destinations')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {language === 'hi'
              ? 'हमारे सबसे लोकप्रिय गंतव्य खोजें, जो अद्वितीय अनुभव और यादगार यात्राएं प्रदान करते हैं'
              : 'Discover our most sought-after destinations, each offering unique experiences and unforgettable memories'}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {destinations.map((dest, index) => (
            <motion.div
              key={dest.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              onClick={() => setSelectedDestination(dest.name)}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={18} />
                    <h3 className="font-bold text-lg">{t(dest.name)}</h3>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white/80">
                        {dest.packages.length} {t('Packages')}
                      </p>
                      <p className="text-xl font-bold">
                        {t('From')} ₹{dest.minPrice.toLocaleString()}
                      </p>
                    </div>
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                      <ArrowRight size={18} className="text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick View Modal */}
        <AnimatePresence>
          {selectedDestination && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedDestination(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between sticky top-0 bg-white dark:bg-gray-800 z-10">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {language === 'hi' ? `${t(selectedDestination)} में पैकेज` : `Packages in ${selectedDestination}`}
                  </h3>
                  <button
                    onClick={() => setSelectedDestination(null)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                  >
                    <X size={24} className="text-gray-600 dark:text-gray-300" />
                  </button>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {destinations
                    .find(d => d.name === selectedDestination)
                    ?.packages.slice(0, 6)
                    .map((pkg) => (
                      <Link
                        key={pkg.id}
                        to={`/package/${pkg.id}`}
                        className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-purple-500 hover:shadow-lg transition-all bg-white dark:bg-gray-900"
                      >
                        <img
                          src={pkg.image}
                          alt={pkg.title}
                          className="w-full h-32 object-cover rounded-lg mb-3"
                        />
                        <h4 className="font-bold text-gray-900 dark:text-white mb-1">{pkg.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          {pkg.durationDays} {t('Days')}
                        </p>
                        <p className="text-lg font-bold text-gray-900 dark:text-white">
                          ₹{pkg.priceBase.toLocaleString()}
                        </p>
                      </Link>
                    ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default DestinationGrid;
