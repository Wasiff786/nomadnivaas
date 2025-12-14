import React from 'react';
import { Quote, Star, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTravel } from '../contexts/TravelContext';

const TestimonialsGrid: React.FC = () => {
  const { language } = useTravel();

  const testimonials = language === 'hi' ? [
    {
      quote: 'NomadNivaas ने हमारा हनीमून यादगार बना दिया। हर डिटेल परफेक्ट था, और सर्विस शानदार थी।',
      author: 'प्रिया और राज शर्मा',
      location: 'मुंबई, भारत',
      rating: 5,
      trip: 'कश्मीर हनीमून पैकेज',
      avatar: '💑',
    },
    {
      quote: 'कश्मीर पैकेज ने सारी उम्मीदें पार कर दीं। हाउसबोट और गुलमर्ग का अनुभव जादुई था!',
      author: 'अमित कुमार',
      location: 'दिल्ली, भारत',
      rating: 5,
      trip: 'कश्मीर एडवेंचर 6 दिन',
      avatar: '🧔',
    },
    {
      quote: 'सबसे बढ़िया ट्रैवल बुकिंग अनुभव! आसान, सस्ता, और शानदार कस्टमर सपोर्ट।',
      author: 'सारा जॉनसन',
      location: 'बैंगलोर, भारत',
      rating: 5,
      trip: 'गोवा बीच हॉलिडे',
      avatar: '👩',
    },
    {
      quote: 'केरला की फैमिली ट्रिप परफेक्ट थी। बैकवाटर क्रूज़ सबके लिए हाइलाइट था!',
      author: 'पटेल परिवार',
      location: 'अहमदाबाद, भारत',
      rating: 5,
      trip: 'केरला फैमिली पैकेज',
      avatar: '👨‍👩‍👧‍👦',
    },
    {
      quote: 'लद्दाख एडवेंचर सपना सच हो गया। NomadNivaas ने सब कुछ संभाला!',
      author: 'विक्रम सिंह',
      location: 'पुणे, भारत',
      rating: 5,
      trip: 'लद्दाख रोड ट्रिप',
      avatar: '🏍️',
    },
    {
      quote: 'शुरू से अंत तक शानदार सेवा। लोकल गाइड्स जानकार थे और होटल बेस्ट!',
      author: 'मीरा रेड्डी',
      location: 'हैदराबाद, भारत',
      rating: 5,
      trip: 'राजस्थान हेरिटेज टूर',
      avatar: '👸',
    },
  ] : [
    {
      quote: 'NomadNivaas made our honeymoon unforgettable. Every detail was perfectly planned, and the service was exceptional throughout our journey.',
      author: 'Priya & Raj Sharma',
      location: 'Mumbai, India',
      rating: 5,
      trip: 'Kashmir Honeymoon Package',
      avatar: '💑',
    },
    {
      quote: 'The Kashmir package exceeded all expectations. The houseboat stay and Gulmarg experience were absolutely magical!',
      author: 'Amit Kumar',
      location: 'Delhi, India',
      rating: 5,
      trip: 'Kashmir Adventure 6 Days',
      avatar: '🧔',
    },
    {
      quote: 'Best travel booking experience ever! Easy to use, great prices, and amazing customer support. Highly recommend!',
      author: 'Sarah Johnson',
      location: 'Bangalore, India',
      rating: 5,
      trip: 'Goa Beach Holiday',
      avatar: '👩',
    },
    {
      quote: 'Our family trip to Kerala was perfectly organized. The backwater cruise was the highlight for everyone!',
      author: 'The Patels',
      location: 'Ahmedabad, India',
      rating: 5,
      trip: 'Kerala Family Package',
      avatar: '👨‍👩‍👧‍👦',
    },
    {
      quote: 'The Ladakh adventure was a dream come true. NomadNivaas took care of everything, allowing us to fully immerse in the experience.',
      author: 'Vikram Singh',
      location: 'Pune, India',
      rating: 5,
      trip: 'Ladakh Road Trip',
      avatar: '🏍️',
    },
    {
      quote: 'Outstanding service from start to finish. The local guides were knowledgeable and the accommodations were top-notch.',
      author: 'Meera Reddy',
      location: 'Hyderabad, India',
      rating: 5,
      trip: 'Rajasthan Heritage Tour',
      avatar: '👸',
    },
  ];

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 transition-colors">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-sm font-medium mb-4">
            {language === 'hi' ? 'यात्री समीक्षाएं' : 'Traveler Reviews'}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {language === 'hi' ? (
              <>हमारे <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500">यात्री</span> क्या कहते हैं</>
            ) : (
              <>What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500">Travelers</span> Say</>
            )}
          </h2>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
            {language === 'hi'
              ? 'भारत भर के असली यात्रियों से NomadNivaas के अनुभव जानें'
              : 'Discover firsthand the transformative impact of NomadNivaas from real travelers across India'}
          </p>
        </motion.div>

        {/* Testimonials Grid - Responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 dark:border-gray-700 relative overflow-hidden group hover:shadow-xl transition-all"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-4 right-4 text-gray-100 dark:text-gray-700 group-hover:text-orange-100 dark:group-hover:text-orange-900/30 transition-colors" size={48} />

              {/* Rating Stars */}
              <div className="flex items-center gap-1 mb-4 relative z-10">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed relative z-10 text-sm sm:text-base">
                "{testimonial.quote}"
              </p>

              {/* Trip Badge */}
              <div className="inline-flex items-center gap-1 px-3 py-1 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-medium rounded-full mb-4">
                <CheckCircle size={12} />
                <span>{testimonial.trip}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-700 relative z-10">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-pink-100 dark:from-orange-900/30 dark:to-pink-900/30 rounded-full flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white text-sm sm:text-base">{testimonial.author}</p>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 dark:bg-purple-600 text-white rounded-full text-sm font-medium">
            <Star size={16} className="text-yellow-400 fill-yellow-400" />
            <span>{language === 'hi' ? '15,000+ खुश यात्रियों से 4.8/5 औसत रेटिंग' : '4.8/5 Average Rating from 15,000+ Happy Travelers'}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsGrid;
