import React, { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTravel } from '../contexts/TravelContext';

const FAQSection: React.FC = () => {
  const { language } = useTravel();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = language === 'hi' ? [
    {
      question: 'यात्रा पैकेज कैसे बुक करें?',
      answer: 'होमपेज पर हमारे सर्च विजेट का उपयोग करें, अपनी तारीखें और यात्री चुनें, फिर बुक करें। आप हमारे पैकेज सेक्शन को भी ब्राउज़ कर सकते हैं।',
    },
    {
      question: 'आप कौन से भुगतान के तरीके स्वीकार करते हैं?',
      answer: 'हम सभी प्रमुख क्रेडिट कार्ड, डेबिट कार्ड, UPI, नेट बैंकिंग, और Paytm, PhonePe, Google Pay जैसे डिजिटल वॉलेट स्वीकार करते हैं।',
    },
    {
      question: 'क्या मैं अपनी बुकिंग रद्द या संशोधित कर सकता हूं?',
      answer: 'हां, अधिकांश बुकिंग पैकेज शर्तों के अनुसार रद्द या संशोधित की जा सकती हैं। कृपया बुकिंग करते समय रद्दीकरण नीति देखें।',
    },
    {
      question: 'क्या यात्रा बीमा और वीजा शामिल हैं?',
      answer: 'यात्रा बीमा अतिरिक्त शुल्क पर चेकआउट के दौरान जोड़ा जा सकता है। कुछ गंतव्यों के लिए वीजा सहायता प्रदान की जाती है।',
    },
    {
      question: 'यात्रा दस्तावेज कैसे प्राप्त करें?',
      answer: 'बुकिंग की पुष्टि होने पर, आपको 24-48 घंटों के भीतर ईमेल के माध्यम से सभी यात्रा दस्तावेज प्राप्त होंगे।',
    },
    {
      question: 'क्या आप ग्रुप डिस्काउंट देते हैं?',
      answer: 'हां, हम ग्रुप बुकिंग (8+ यात्री) के लिए विशेष छूट देते हैं। कस्टमाइज़्ड ग्रुप पैकेज के लिए हमसे संपर्क करें।',
    },
  ] : [
    {
      question: 'How do I book a travel package?',
      answer: 'Simply use our search widget on the homepage to find your desired destination, select your dates and travelers, then proceed to book. You can also browse our packages section to explore all available options.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, UPI, net banking, and digital wallets like Paytm, PhonePe, and Google Pay for your convenience.',
    },
    {
      question: 'Can I cancel or modify my booking?',
      answer: 'Yes, most bookings can be cancelled or modified depending on the package terms. Please check the cancellation policy while booking or contact our support team for assistance.',
    },
    {
      question: 'Are travel insurance and visas included?',
      answer: 'Travel insurance can be added during checkout for an additional fee. Visa assistance is provided for certain destinations. Please check the package details or contact us for specific requirements.',
    },
    {
      question: 'How do I get travel documents?',
      answer: 'Once your booking is confirmed, you\'ll receive all travel documents including vouchers, itinerary, and contact details via email within 24-48 hours.',
    },
    {
      question: 'Do you offer group discounts?',
      answer: 'Yes, we offer special discounts for group bookings (typically 8+ travelers). Contact our team for customized group packages and pricing.',
    },
  ];

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {language === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न' : 'Frequently Asked Questions'}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            {language === 'hi'
              ? 'बुकिंग और यात्रा के बारे में सामान्य प्रश्नों के उत्तर पाएं'
              : 'Find answers to common questions about booking and traveling with us'}
          </p>
        </motion.div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'hi' ? 'प्रश्न खोजें...' : 'Search FAQs...'}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none placeholder-gray-400"
          />
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-white dark:bg-gray-800"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <span className="font-semibold text-gray-900 dark:text-white pr-4">{faq.question}</span>
                  <ChevronDown
                    size={20}
                    className={`text-gray-600 dark:text-gray-400 transition-transform flex-shrink-0 ${openIndex === index ? 'transform rotate-180' : ''
                      }`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              {language === 'hi' ? 'आपकी खोज से मेल खाने वाले कोई प्रश्न नहीं मिले।' : 'No FAQs found matching your search.'}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
