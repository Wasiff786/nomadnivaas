import React from 'react';
import { Search, Calendar, CreditCard, Plane } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTravel } from '../contexts/TravelContext';
import { TRANSLATIONS } from '../constants';

const HowItWorks: React.FC = () => {
  const { language } = useTravel();
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const steps = [
    {
      icon: Search,
      title: language === 'hi' ? 'खोजें' : 'Search',
      description: language === 'hi'
        ? 'हमारे क्यूरेटेड ट्रैवल पैकेज ब्राउज़ करें या स्मार्ट सर्च का उपयोग करें।'
        : 'Browse through our curated collection of travel packages or use our smart search to find your perfect destination.',
      color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    },
    {
      icon: Calendar,
      title: language === 'hi' ? 'चुनें और कस्टमाइज़ करें' : 'Select & Customize',
      description: language === 'hi'
        ? 'अपनी पसंदीदा तारीखें चुनें और यात्रा कार्यक्रम कस्टमाइज़ करें।'
        : 'Choose your preferred dates, number of travelers, and customize your itinerary to match your preferences.',
      color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
    },
    {
      icon: CreditCard,
      title: language === 'hi' ? 'बुक करें और भुगतान करें' : 'Book & Pay',
      description: language === 'hi'
        ? 'आसान भुगतान प्रक्रिया के साथ सुरक्षित बुकिंग।'
        : 'Secure your booking with our easy payment process. Multiple payment options available for your convenience.',
      color: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
    },
    {
      icon: Plane,
      title: language === 'hi' ? 'यात्रा करें और आनंद लें' : 'Travel & Enjoy',
      description: language === 'hi'
        ? 'अपने बैग पैक करें और यादें बनाएं। हम सभी विवरण संभालते हैं।'
        : 'Pack your bags and embark on an unforgettable journey. We handle all the details so you can focus on making memories.',
      color: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {language === 'hi' ? 'कैसे काम करता है' : 'How It Works'}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {language === 'hi'
              ? 'अपनी सपनों की छुट्टी की योजना बनाना कभी इतना आसान नहीं था।'
              : 'Planning your dream vacation has never been easier. Follow these simple steps to get started.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {/* Connector Line (hidden on last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gray-200 dark:bg-gray-700 -translate-x-1/2 z-0">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                      className="h-full bg-gray-900 dark:bg-purple-500"
                    />
                  </div>
                )}

                <div className="text-center relative z-10">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-20 h-20 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
                  >
                    <Icon size={36} />
                  </motion.div>

                  {/* Step Number */}
                  <div className="w-8 h-8 bg-gray-900 dark:bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm mx-auto mb-4">
                    {index + 1}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
