import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ChevronLeft, ChevronRight, TrendingUp, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTravel } from '../contexts/TravelContext';

const Hero3D: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoplayIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Get packages from Firestore via context
  const { packages } = useTravel();

  // Display top 7 packages in the slider for more variety
  const sliderItems = useMemo(() => packages.slice(0, 7), [packages]);
  const itemCount = sliderItems.length || 1;

  // Autoplay functionality
  useEffect(() => {
    if (!isPaused && sliderItems.length > 0) {
      autoplayIntervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % itemCount);
      }, 4000); // 4 seconds per slide
    } else {
      if (autoplayIntervalRef.current) {
        clearInterval(autoplayIntervalRef.current);
      }
    }

    return () => {
      if (autoplayIntervalRef.current) {
        clearInterval(autoplayIntervalRef.current);
      }
    };
  }, [isPaused, itemCount, sliderItems.length]);

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev - 1 + itemCount) % itemCount);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % itemCount);
  };

  const goToSlide = (index: number) => {
    setActiveIndex(index);
  };

  // Get visible slides (3 at a time for 3D effect)
  const getVisibleSlides = () => {
    if (sliderItems.length === 0) return [];
    const slides = [];
    for (let i = -1; i <= 1; i++) {
      const index = (activeIndex + i + itemCount) % itemCount;
      slides.push({ ...sliderItems[index], offset: i, originalIndex: index });
    }
    return slides;
  };

  const visibleSlides = getVisibleSlides();

  // Don't render if no packages
  if (sliderItems.length === 0) {
    return <div className="w-full h-full flex items-center justify-center text-white/60">Loading packages...</div>;
  }

  return (
    <div
      className="w-full h-full relative overflow-visible"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* 3D Carousel Container */}
      <div className="relative w-full h-full flex items-center justify-center" style={{ perspective: '1200px' }}>
        <AnimatePresence mode="popLayout">
          {visibleSlides.map((slide) => {
            const isCenter = slide.offset === 0;
            const isLeft = slide.offset === -1;
            const isRight = slide.offset === 1;

            return (
              <motion.div
                key={slide.id}
                initial={{
                  opacity: 0,
                  x: slide.offset * 200,
                  scale: 0.7,
                  rotateY: slide.offset * 25,
                  z: -200
                }}
                animate={{
                  opacity: isCenter ? 1 : 0.6,
                  x: slide.offset * 180,
                  scale: isCenter ? 1 : 0.75,
                  rotateY: slide.offset * 15,
                  z: isCenter ? 0 : -150
                }}
                exit={{
                  opacity: 0,
                  x: slide.offset * 200,
                  scale: 0.6
                }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 30,
                  duration: 0.5
                }}
                className={`absolute ${isCenter ? 'z-30' : isLeft ? 'z-20' : 'z-10'}`}
                style={{
                  transformStyle: 'preserve-3d',
                  width: isCenter ? '340px' : '260px',
                  height: isCenter ? '420px' : '340px',
                }}
                onClick={() => !isCenter && goToSlide(slide.originalIndex)}
              >
                <div
                  className={`w-full h-full rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 ${isCenter
                    ? 'ring-4 ring-white/30 cursor-default'
                    : 'cursor-pointer hover:scale-105'
                    }`}
                  style={{
                    boxShadow: isCenter
                      ? '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                      : '0 10px 25px -5px rgba(0, 0, 0, 0.3)'
                  }}
                >
                  {/* Image */}
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Content Overlay - Only visible on center */}
                  {isCenter && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="absolute bottom-0 left-0 right-0 p-5 text-white"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin size={14} className="text-orange-400" />
                        <span className="text-xs font-medium text-orange-400 uppercase tracking-wider">
                          {slide.region}
                        </span>
                      </div>
                      <h3 className="font-bold text-lg mb-1 leading-tight">{slide.title}</h3>
                      <p className="text-sm text-white/80 line-clamp-2">{slide.shortDescription}</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xl font-bold">₹{slide.priceBase.toLocaleString()}</span>
                        <span className="text-xs bg-white/20 px-2 py-1 rounded-full">{slide.durationDays} Days</span>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Navigation Controls - LARGE and PROMINENT */}
      <button
        onClick={goToPrevious}
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 bg-white shadow-xl rounded-full flex items-center justify-center hover:bg-gray-100 hover:scale-110 transition-all z-50 border border-gray-200"
        aria-label="Previous slide"
      >
        <ChevronLeft size={28} className="text-gray-800" />
      </button>

      <button
        onClick={goToNext}
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 bg-white shadow-xl rounded-full flex items-center justify-center hover:bg-gray-100 hover:scale-110 transition-all z-50 border border-gray-200"
        aria-label="Next slide"
      >
        <ChevronRight size={28} className="text-gray-800" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-50 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full">
        {sliderItems.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all rounded-full ${index === activeIndex
              ? 'w-8 h-2 bg-white'
              : 'w-2 h-2 bg-white/40 hover:bg-white/70'
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Trending Badge */}
      <div className="absolute top-4 right-4 z-40 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg">
        <TrendingUp size={14} />
        <span>Trending</span>
      </div>
    </div>
  );
};

export default Hero3D;
