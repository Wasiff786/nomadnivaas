import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Tag, Clock, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PACKAGES } from '../constants';
import { Link } from 'react-router-dom';
import { useTravel } from '../contexts/TravelContext';

const DealsCarousel: React.FC = () => {
  const { language } = useTravel();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Create featured deals from packages (top rated, with discount simulation)
  const deals = React.useMemo(() => {
    return PACKAGES
      .filter(pkg => pkg.rating >= 4.5)
      .slice(0, 6)
      .map(pkg => ({
        ...pkg,
        discount: Math.floor(Math.random() * 30) + 15, // 15-45% discount
        originalPrice: Math.round(pkg.priceBase * 1.3), // 30% markup for original
        expiresIn: Math.floor(Math.random() * 5) + 2, // 2-7 days
      }));
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % deals.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + deals.length) % deals.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section id="deals" className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 transition-colors">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-sm font-bold mb-4">
            <Tag size={16} />
            {language === 'hi' ? 'सीमित समय के ऑफर' : 'Limited Time Offers'}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {language === 'hi' ? 'विशेष डील और ऑफर' : 'Special Deals & Offers'}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {language === 'hi'
              ? 'इन विशेष ऑफर्स को मिस न करें। अभी बुक करें और बचत करें!'
              : 'Don\'t miss out on these exclusive deals. Book now and save big on your next adventure!'}
          </p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          {/* Carousel Container */}
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -300 }}
                transition={{ duration: 0.5 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden"
              >
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Image Side */}
                  <div className="relative h-64 md:h-96 overflow-hidden">
                    <img
                      src={deals[currentIndex].image}
                      alt={deals[currentIndex].title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    {/* Discount Badge */}
                    <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
                      {deals[currentIndex].discount}% {language === 'hi' ? 'छूट' : 'OFF'}
                    </div>
                    {/* Timer Badge */}
                    <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded-full flex items-center gap-2 text-sm">
                      <Clock size={16} />
                      {deals[currentIndex].expiresIn} {language === 'hi' ? 'दिन बाकी' : 'days left'}
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className="p-8 md:p-12 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs font-bold">
                          {deals[currentIndex].region}
                        </span>
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-400">★</span>
                          <span className="font-bold text-gray-900 dark:text-white">{deals[currentIndex].rating}</span>
                          <span className="text-gray-500 dark:text-gray-400 text-sm">({deals[currentIndex].reviewsCount})</span>
                        </div>
                      </div>
                      <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        {deals[currentIndex].title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3">
                        {deals[currentIndex].shortDescription}
                      </p>
                      <div className="flex items-baseline gap-3 mb-6">
                        <span className="text-3xl font-bold text-gray-900 dark:text-white">
                          ₹{deals[currentIndex].priceBase.toLocaleString()}
                        </span>
                        <span className="text-xl text-gray-400 line-through">
                          ₹{deals[currentIndex].originalPrice.toLocaleString()}
                        </span>
                        <span className="text-green-600 font-bold">
                          {language === 'hi' ? 'बचत' : 'Save'} ₹{(deals[currentIndex].originalPrice - deals[currentIndex].priceBase).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <Link
                      to={`/package/${deals[currentIndex].id}`}
                      className="w-full bg-gradient-to-r from-purple-600 to-orange-500 text-white py-4 rounded-lg font-bold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                    >
                      {language === 'hi' ? 'अभी बुक करें' : 'Book Now'}
                      <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors z-10"
          >
            <ChevronLeft size={24} className="text-gray-900 dark:text-white" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors z-10"
          >
            <ChevronRight size={24} className="text-gray-900 dark:text-white" />
          </button>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {deals.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all rounded-full ${index === currentIndex
                    ? 'w-8 h-2 bg-purple-600'
                    : 'w-2 h-2 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400'
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DealsCarousel;
