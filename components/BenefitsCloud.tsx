import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Clock, Headphones, CreditCard, Star, Users, CheckCircle, Award } from 'lucide-react';
import { useTravel } from '../contexts/TravelContext';

const BenefitsCloud: React.FC = () => {
  const { language } = useTravel();

  const benefits = language === 'hi' ? [
    { label: 'सर्वश्रेष्ठ कीमतें', desc: 'सबसे कम कीमत की गारंटी', icon: CreditCard, color: 'from-blue-500 to-blue-600' },
    { label: '24/7 सहायता', desc: 'हर समय सहायता उपलब्ध', icon: Headphones, color: 'from-purple-500 to-purple-600' },
    { label: 'आसान बुकिंग', desc: '3-चरण सरल बुकिंग', icon: CheckCircle, color: 'from-green-500 to-green-600' },
    { label: 'तुरंत पुष्टि', desc: 'रियल-टाइम बुकिंग अपडेट', icon: Clock, color: 'from-yellow-500 to-orange-500' },
    { label: 'सुरक्षित भुगतान', desc: '100% सुरक्षित लेनदेन', icon: Shield, color: 'from-pink-500 to-red-500' },
    { label: 'सत्यापित समीक्षाएं', desc: 'असली यात्री फीडबैक', icon: Star, color: 'from-indigo-500 to-purple-500' },
    { label: 'विशेषज्ञ गाइड', desc: 'पेशेवर स्थानीय गाइड', icon: Users, color: 'from-teal-500 to-cyan-500' },
    { label: 'यात्रा बीमा', desc: 'व्यापक कवरेज', icon: Award, color: 'from-orange-500 to-red-500' },
  ] : [
    { label: 'Best Prices', desc: 'Guaranteed lowest prices', icon: CreditCard, color: 'from-blue-500 to-blue-600' },
    { label: '24/7 Support', desc: 'Round the clock assistance', icon: Headphones, color: 'from-purple-500 to-purple-600' },
    { label: 'Easy Booking', desc: 'Simple 3-step booking process', icon: CheckCircle, color: 'from-green-500 to-green-600' },
    { label: 'Instant Confirmation', desc: 'Real-time booking updates', icon: Clock, color: 'from-yellow-500 to-orange-500' },
    { label: 'Secure Payments', desc: '100% secure transactions', icon: Shield, color: 'from-pink-500 to-red-500' },
    { label: 'Verified Reviews', desc: 'Authentic traveler feedback', icon: Star, color: 'from-indigo-500 to-purple-500' },
    { label: 'Expert Guides', desc: 'Professional local guides', icon: Users, color: 'from-teal-500 to-cyan-500' },
    { label: 'Travel Insurance', desc: 'Comprehensive coverage', icon: Award, color: 'from-orange-500 to-red-500' },
  ];

  return (
    <section id="benefits" className="py-16 md:py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-white/80 text-sm font-medium mb-4">
            {language === 'hi' ? 'हमें क्यों चुनें' : 'Why Choose Us'}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            {language === 'hi' ? (
              <>NomadNivaas <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">क्यों चुनें?</span></>
            ) : (
              <>Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">NomadNivaas</span>?</>
            )}
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto px-4">
            {language === 'hi'
              ? 'आधुनिक यात्रियों के लिए डिज़ाइन की गई हमारी व्यापक यात्रा सेवाओं का अनुभव करें'
              : 'Experience the difference with our comprehensive travel services designed for modern explorers'}
          </p>
        </motion.div>

        {/* Benefits Grid - Responsive */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center hover:bg-white/10 transition-all group"
            >
              <div className={`w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-3 sm:mb-4 rounded-xl bg-gradient-to-br ${benefit.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                <benefit.icon size={24} className="text-white" />
              </div>
              <h3 className="font-bold text-sm sm:text-base text-white mb-1">{benefit.label}</h3>
              <p className="text-xs sm:text-sm text-gray-400 hidden sm:block">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 md:mt-16 flex flex-wrap justify-center items-center gap-6 md:gap-10"
        >
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-white">15K+</p>
            <p className="text-xs md:text-sm text-gray-400">{language === 'hi' ? 'खुश यात्री' : 'Happy Travelers'}</p>
          </div>
          <div className="w-px h-10 bg-white/20 hidden sm:block" />
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-white">50+</p>
            <p className="text-xs md:text-sm text-gray-400">{language === 'hi' ? 'गंतव्य' : 'Destinations'}</p>
          </div>
          <div className="w-px h-10 bg-white/20 hidden sm:block" />
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-white">4.8★</p>
            <p className="text-xs md:text-sm text-gray-400">{language === 'hi' ? 'औसत रेटिंग' : 'Average Rating'}</p>
          </div>
          <div className="w-px h-10 bg-white/20 hidden sm:block" />
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-white">5+</p>
            <p className="text-xs md:text-sm text-gray-400">{language === 'hi' ? 'वर्षों का अनुभव' : 'Years Experience'}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BenefitsCloud;
