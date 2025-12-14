import React, { useState } from 'react';
import { ArrowRight, Globe, TrendingUp, Sparkles } from 'lucide-react';
import Hero3D from '../components/Hero3D';
import SearchWidget from '../components/SearchWidget';
import DestinationGrid from '../components/DestinationGrid';
import DealsCarousel from '../components/DealsCarousel';
import HowItWorks from '../components/HowItWorks';
import BenefitsCloud from '../components/BenefitsCloud';
import StatsSection from '../components/StatsSection';
import TestimonialsGrid from '../components/TestimonialsGrid';
import FAQSection from '../components/FAQSection';
import FilterBar from '../components/FilterBar';
import PackageCard from '../components/PackageCard';
import AISuggestions from '../components/AISuggestions';
import TravelGallery from '../components/TravelGallery';
import { useTravel } from '../contexts/TravelContext';
import { TRANSLATIONS } from '../constants';
import { motion } from 'framer-motion';
import { Region } from '../types';

const Home: React.FC = () => {
  const { filteredPackages, setFilters, language, setLanguage } = useTravel();
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const [visibleCount, setVisibleCount] = useState(9);

  const loadMore = () => setVisibleCount(prev => prev + 6);

  const handleCategoryClick = (category: string) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category as any)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category as any]
    }));
    const packagesSection = document.querySelector('.container.mx-auto.px-4.py-12');
    if (packagesSection) {
      packagesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Hero Section - Split Layout */}
      <section className="relative w-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div className="container mx-auto px-4 min-h-[600px] md:min-h-[700px] flex flex-col lg:flex-row items-center py-16 lg:py-0">
          {/* Left Content */}
          <div className="w-full lg:w-1/2 z-10 text-center lg:text-left mb-8 lg:mb-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-semibold border border-white/20 mb-6">
                ✈️ {t.heroTagline}
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                {language === 'en' ? 'Explore the World' : 'दुनिया को एक्सप्लोर करें'}
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">
                  {language === 'en' ? 'Your Way' : 'अपने तरीके से'}
                </span>
              </h1>

              <p className="text-lg md:text-xl text-gray-300 max-w-lg mx-auto lg:mx-0 mb-8">
                {t.heroSubtitle}
              </p>

              {/* Quick Stats */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-8">
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">50+</p>
                  <p className="text-sm text-gray-400">Destinations</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">15K+</p>
                  <p className="text-sm text-gray-400">Happy Travelers</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">4.8★</p>
                  <p className="text-sm text-gray-400">Average Rating</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <button
                  onClick={() => {
                    const packagesSection = document.getElementById('packages');
                    if (packagesSection) {
                      packagesSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full font-bold hover:from-orange-600 hover:to-pink-600 transition-all shadow-lg shadow-orange-500/30 flex items-center"
                >
                  {t.explorePackages} <ArrowRight size={20} className="ml-2" />
                </button>
                <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-full font-bold hover:bg-white/20 transition-all flex items-center">
                  <Globe size={20} className="mr-2" /> {t.destinations}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right - 3D Slider */}
          <div className="w-full lg:w-1/2 h-[400px] md:h-[500px] lg:h-[600px] relative">
            <Hero3D />
          </div>
        </div>
      </section>

      {/* Search Widget Section */}
      <section className="container mx-auto px-4 -mt-8 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <SearchWidget />
        </motion.div>
      </section>


      {/* Popular Destinations */}
      <DestinationGrid />

      {/* Special Deals & Offers */}
      <DealsCarousel />

      {/* Filters & Content */}
      <FilterBar />

      <section id="packages" className="container mx-auto px-4 py-12">
        <AISuggestions />

        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            {t.discoverAmazing}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 hidden md:block">
            {t.showing} {Math.min(visibleCount, filteredPackages.length)} {t.of} {filteredPackages.length} {t.packages}
          </p>
        </div>

        {filteredPackages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.slice(0, visibleCount).map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-xl font-semibold text-gray-400 mb-4">No packages found matching your criteria.</h3>
            <button
              onClick={() => window.location.reload()}
              className="text-gray-900 underline hover:no-underline font-medium"
            >
              Reset Filters
            </button>
          </div>
        )}

        {visibleCount < filteredPackages.length && (
          <div className="mt-16 text-center">
            <button
              onClick={loadMore}
              className="px-8 py-3 bg-gray-100 border border-gray-300 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition-all"
            >
              Load More Packages
            </button>
          </div>
        )}
      </section>

      {/* How It Works */}
      <HowItWorks />

      {/* Testimonials */}
      <TestimonialsGrid />

      {/* Benefits */}
      <BenefitsCloud />

      {/* Stats */}
      <StatsSection />

      {/* FAQ */}
      <FAQSection />

      {/* Newsletter Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {language === 'hi' ? 'ट्रैवल डील्स से अपडेट रहें' : 'Stay Updated with Travel Deals'}
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              {language === 'hi'
                ? 'हमारे न्यूज़लेटर को सब्सक्राइब करें और एक्सक्लूसिव डील्स, ट्रैवल टिप्स पाएं।'
                : 'Subscribe to our newsletter and get exclusive deals, travel tips, and destination guides delivered to your inbox.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder={language === 'hi' ? 'ईमेल दर्ज करें' : 'Enter your email'}
                className="flex-1 px-6 py-4 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
              />
              <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-orange-500 text-white rounded-lg font-bold hover:opacity-90 transition-opacity">
                {language === 'hi' ? 'सब्सक्राइब करें' : 'Subscribe'}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Travel Gallery */}
      <TravelGallery title={language === 'hi' ? 'यात्रा गैलरी' : 'Travel Gallery'} />

      {/* Enhanced Footer */}
      <footer className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 transition-colors">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2">
              <h4 className="font-bold text-xl mb-4 text-gray-900 dark:text-white">NomadNivaas</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 max-w-md">
                Travel with purpose. Curated experiences for the modern world. Discover amazing destinations and create unforgettable memories.
              </p>
              <div className="flex gap-4">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-brand-purple hover:text-white cursor-pointer transition-colors">
                  <span className="font-bold">f</span>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-brand-purple hover:text-white cursor-pointer transition-colors">
                  <span className="font-bold">t</span>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-brand-purple hover:text-white cursor-pointer transition-colors">
                  <span className="font-bold">ig</span>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-gray-900 dark:text-white">{t.destinations}</h4>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                {(['Kashmir', 'Goa', 'Ladakh', 'Kerala', 'Himachal', 'Rajasthan', 'Uttarakhand'] as Region[]).map(region => (
                  <li
                    key={region}
                    onClick={() => {
                      setFilters(prev => ({ ...prev, regions: [region] }));
                      document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-brand-purple dark:hover:text-brand-purple cursor-pointer transition-colors"
                  >
                    {region}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 md:mb-0">
              © 2024 NomadNivaas by Team Digii. {t.allRights}
            </p>
            <div className="flex gap-6 text-sm text-gray-600 dark:text-gray-400">
              <span
                onClick={() => setLanguage('en')}
                className={`cursor-pointer transition-colors ${language === 'en' ? 'text-brand-purple font-bold' : 'hover:text-gray-900 dark:hover:text-white'}`}
              >
                English
              </span>
              <span
                onClick={() => setLanguage('hi')}
                className={`cursor-pointer transition-colors ${language === 'hi' ? 'text-brand-purple font-bold' : 'hover:text-gray-900 dark:hover:text-white'}`}
              >
                हिंदी
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
