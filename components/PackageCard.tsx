import React, { useState, useRef, useEffect } from 'react';
import { Star, Clock, Heart } from 'lucide-react';
import { TravelPackage } from '../types';
import { motion } from 'framer-motion';
import { useTravel } from '../contexts/TravelContext';
import { Link } from 'react-router-dom';

interface PackageCardProps {
  pkg: TravelPackage;
}

const PackageCard: React.FC<PackageCardProps> = ({ pkg }) => {
  const { toggleWishlist, user, login, language } = useTravel();
  const isWishlisted = user.wishlist.includes(pkg.id);
  const [showAuthPrompt, setShowAuthPrompt] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: '50px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user.isAuthenticated) {
      setShowAuthPrompt(true);
      // Simulate login for demo purposes after 1.5s if they click
      setTimeout(() => {
        login();
        setShowAuthPrompt(false);
      }, 1500);
    } else {
      toggleWishlist(pkg.id);
    }
  };

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "50px" }}
      whileHover={{ y: -6 }}
      className="group bg-white dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full relative"
    >
      <Link to={`/package/${pkg.id}`} className="block flex-1 flex flex-col h-full">
        {/* Image Area - Aspect Ratio 4:3 for better visibility */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-800">
          {/* Blur Placeholder */}
          {!isImageLoaded && (
            <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse flex items-center justify-center">
              <span className="text-gray-400 text-sm">Loading...</span>
            </div>
          )}

          {/* Actual Image with fallback */}
          {isInView && (
            <img
              ref={imgRef}
              src={pkg.image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800'}
              alt={pkg.title}
              loading="lazy"
              onLoad={() => setIsImageLoaded(true)}
              onError={(e) => {
                // Fallback to placeholder if image fails to load
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800';
                setIsImageLoaded(true);
              }}
              className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${isImageLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md'
                }`}
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

          {/* Region Tag */}
          <div className="absolute bottom-4 left-4">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-wider rounded-full">
              {pkg.region}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-display font-bold text-brand-black dark:text-white leading-tight line-clamp-1 group-hover:text-brand-purple transition-colors">
              {pkg.title}
            </h3>
            <div className="flex items-center space-x-1 bg-brand-yellow/10 px-2 py-0.5 rounded-md">
              <Star size={12} className="text-brand-yellow fill-brand-yellow" />
              <span className="text-xs font-bold text-brand-yellow darken-10">{pkg.rating}</span>
            </div>
          </div>

          <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-2 mb-4 font-body">{pkg.shortDescription}</p>

          <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50 dark:border-gray-700">
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-medium">{language === 'hi' ? 'शुरू से' : 'Starting from'}</span>
              <span className="text-lg font-bold text-brand-black dark:text-white">₹{pkg.priceBase.toLocaleString()}</span>
            </div>
            <div className="flex items-center text-gray-400 text-xs font-medium bg-gray-50 dark:bg-gray-700 px-3 py-1.5 rounded-lg">
              <Clock size={14} className="mr-1.5" />
              {pkg.durationDays} {language === 'hi' ? 'दिन' : 'Days'}
            </div>
          </div>
        </div>
      </Link>

      {/* Wishlist Button (Outside Link to prevent navigation when clicking heart) */}
      <button
        onClick={handleHeartClick}
        aria-label={isWishlisted ? "Remove from wishlist" : "Save to wishlist"}
        className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-white transition-all group/btn z-10"
      >
        <Heart
          size={20}
          className={`transition-colors duration-300 ${isWishlisted ? 'fill-brand-purple text-brand-purple' : 'text-white group-hover/btn:text-brand-purple'}`}
        />
      </button>

      {/* Auth Toast Mock */}
      {showAuthPrompt && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-20 text-center p-6 fade-in">
          <div>
            <p className="text-white font-bold mb-2">Sign in to save!</p>
            <p className="text-gray-300 text-xs">Logging you in as demo user...</p>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default PackageCard;