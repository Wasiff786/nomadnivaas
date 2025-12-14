import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PACKAGES, TRANSLATIONS } from '../constants';
import { Language, TravelPackage } from '../types';
import { MapPin, Clock, Star, Users, CheckCircle, ArrowLeft, ChevronLeft, ChevronRight, X, Maximize2, Loader2 } from 'lucide-react';
import BookingModal from '../components/BookingModal';
import { motion, AnimatePresence } from 'framer-motion';
import { getPackageById } from '../services/packageService';
import PackageMap from '../components/PackageMap';

interface PackageDetailsProps {
  language: Language;
}

const PackageDetails: React.FC<PackageDetailsProps> = ({ language }) => {
  const { id } = useParams<{ id: string }>();
  const t = TRANSLATIONS[language];
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Firestore package state
  const [pkg, setPkg] = useState<TravelPackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch package from Firestore
  useEffect(() => {
    const fetchPackage = async () => {
      if (!id) return;

      setLoading(true);
      setError(null);

      try {
        // Try Firestore first
        const firestorePkg = await getPackageById(id);

        if (firestorePkg) {
          setPkg(firestorePkg);
        } else {
          // Fallback to local PACKAGES
          const localPkg = PACKAGES.find(p => p.id === id);
          if (localPkg) {
            setPkg(localPkg);
          } else {
            setError('Package not found');
          }
        }
      } catch (err) {
        console.error('Error fetching package:', err);
        // Fallback to local PACKAGES on error
        const localPkg = PACKAGES.find(p => p.id === id);
        if (localPkg) {
          setPkg(localPkg);
        } else {
          setError('Package not found');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPackage();
  }, [id]);

  // Use gallery if available, otherwise fallback to single image
  const galleryImages = pkg?.gallery && pkg.gallery.length > 0 ? pkg.gallery : (pkg ? [pkg.image] : []);

  useEffect(() => {
    // Reset to first image when package changes
    setSelectedImageIndex(0);
  }, [id]);

  useEffect(() => {
    // Close lightbox on Escape key
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isLightboxOpen) {
        setIsLightboxOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isLightboxOpen]);

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (isLightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isLightboxOpen]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-gray-600">Loading package details...</p>
        </div>
      </div>
    );
  }

  // Error or not found state
  if (error || !pkg) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Package Not Found</h2>
          <p className="text-gray-600 mb-4">{error || 'The package you are looking for does not exist.'}</p>
          <Link to="/" className="inline-flex items-center text-orange-500 hover:text-orange-600">
            <ArrowLeft size={20} className="mr-2" /> Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const title = pkg.title;
  const description = pkg.longDescription;

  const goToPreviousImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const goToNextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Hero Image with Gallery */}
      <div className="relative h-[50vh] w-full">
        <motion.img
          key={selectedImageIndex}
          src={galleryImages[selectedImageIndex]}
          alt={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        {/* Lightbox Trigger Button */}
        <button
          onClick={() => setIsLightboxOpen(true)}
          className="absolute top-4 right-4 bg-white/20 backdrop-blur-md hover:bg-white/30 p-3 rounded-full transition-all border border-white/30 z-10"
          aria-label="View full gallery"
        >
          <Maximize2 size={20} className="text-white" />
        </button>

        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 text-white">
          <div className="container mx-auto">
            <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
              <ArrowLeft size={20} className="mr-2" /> Back to Packages
            </Link>
            <div className="flex flex-wrap items-center gap-4 text-sm font-medium uppercase tracking-wider mb-2">
              <span className="bg-brand-orange px-3 py-1 rounded-full">{pkg.region}</span>
              {pkg.tags.map(tag => (
                <span key={tag} className="border border-white/30 px-3 py-1 rounded-full backdrop-blur-sm">{tag}</span>
              ))}
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-bold mb-4">{title}</h1>
            <div className="flex items-center gap-6 text-white/90">
              <div className="flex items-center gap-2"><Clock size={20} /> {pkg.durationDays} {t.days}</div>
              <div className="flex items-center gap-2"><Star size={20} fill="currentColor" className="text-yellow-400" /> {pkg.rating} ({pkg.reviewsCount} {t.reviews})</div>
            </div>
          </div>
        </div>
      </div>

      {/* Thumbnail Strip */}
      {galleryImages.length > 1 && (
        <div className="bg-white border-b border-gray-200 py-4">
          <div className="container mx-auto px-4">
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              {galleryImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 transition-all ${selectedImageIndex === index
                    ? 'border-brand-purple ring-2 ring-brand-purple/20 scale-105'
                    : 'border-gray-200 hover:border-brand-purple/50'
                    }`}
                  aria-label={`View image ${index + 1}`}
                >
                  <img
                    src={img}
                    alt={`${title} - Image ${index + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {selectedImageIndex === index && (
                    <div className="absolute inset-0 bg-brand-purple/20" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-12 flex flex-col lg:flex-row gap-12">
        {/* Main Content */}
        <div className="lg:w-2/3">
          <div className="bg-white rounded-2xl p-8 shadow-sm mb-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">Overview</h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-6">{description}</p>

            <h3 className="font-bold text-lg mb-4 text-gray-900">Amenities</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {pkg.amenities.map(item => (
                <div key={item} className="flex items-center gap-2 text-gray-600">
                  <CheckCircle size={16} className="text-brand-green" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">{t.itinerary}</h2>
            <div className="space-y-8">
              {pkg.itinerary.map((day) => (
                <div key={day.day} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-brand-green text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                      {day.day}
                    </div>
                    <div className="w-0.5 bg-gray-200 h-full mt-2"></div>
                  </div>
                  <div className="pb-8">
                    <h4 className="text-lg font-bold text-gray-900 mb-2">
                      {day.title}
                    </h4>
                    <p className="text-gray-600">
                      {(day as any).description || (day as any).desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:w-1/3">
          <div className="sticky top-24 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex justify-between items-end mb-6">
              <div>
                <p className="text-sm text-gray-500">Starting from</p>
                <p className="text-3xl font-bold text-gray-900">₹{pkg.priceBase.toLocaleString()}</p>
              </div>
              <div className="text-sm text-gray-500 mb-1">{t.perPerson}</div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm py-2 border-b">
                <span className="text-gray-600">Duration</span>
                <span className="font-medium">{pkg.durationDays} Days</span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b">
                <span className="text-gray-600">Max Group Size</span>
                <span className="font-medium">20 People</span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b">
                <span className="text-gray-600">Location</span>
                <span className="font-medium">{pkg.region}</span>
              </div>
            </div>

            <button
              onClick={() => setIsBookingOpen(true)}
              className="w-full bg-brand-orange text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors shadow-lg shadow-orange-200"
            >
              {t.bookNow}
            </button>

            <p className="text-xs text-center text-gray-400 mt-4">No payment required today. Reserve your spot now.</p>
          </div>

          {/* Google Maps Location */}
          <div className="mt-6">
            <PackageMap region={pkg.region} coordinates={(pkg as any).coordinates} />
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={() => setIsLightboxOpen(false)}
          >
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-50 p-2"
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>

            <div
              className="relative max-w-7xl w-full h-full flex items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Previous Button */}
              {galleryImages.length > 1 && (
                <button
                  onClick={goToPreviousImage}
                  className="absolute left-4 bg-white/20 backdrop-blur-md hover:bg-white/30 p-3 rounded-full transition-all border border-white/30 z-40"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={32} className="text-white" />
                </button>
              )}

              {/* Main Image */}
              <motion.img
                key={selectedImageIndex}
                src={galleryImages[selectedImageIndex]}
                alt={`${title} - Image ${selectedImageIndex + 1}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="max-w-full max-h-full mx-auto object-contain rounded-lg"
                loading="lazy"
              />

              {/* Next Button */}
              {galleryImages.length > 1 && (
                <button
                  onClick={goToNextImage}
                  className="absolute right-4 bg-white/20 backdrop-blur-md hover:bg-white/30 p-3 rounded-full transition-all border border-white/30 z-40"
                  aria-label="Next image"
                >
                  <ChevronRight size={32} className="text-white" />
                </button>
              )}

              {/* Image Counter */}
              {galleryImages.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm font-medium">
                  {selectedImageIndex + 1} / {galleryImages.length}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        pkg={pkg}
      />
    </div>
  );
};

export default PackageDetails;
