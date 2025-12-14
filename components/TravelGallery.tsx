import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { useTravel } from '../contexts/TravelContext';

// Beautiful travel images from Unsplash
const GALLERY_IMAGES = [
    { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', title: 'Kashmir Dal Lake', titleHi: 'कश्मीर डल झील', location: 'Srinagar, Kashmir', locationHi: 'श्रीनगर, कश्मीर' },
    { url: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800', title: 'Goa Beach Sunset', titleHi: 'गोवा बीच सूर्यास्त', location: 'Calangute, Goa', locationHi: 'कैलंगुट, गोवा' },
    { url: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800', title: 'Pangong Lake', titleHi: 'पैंगोंग झील', location: 'Ladakh', locationHi: 'लद्दाख' },
    { url: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800', title: 'Kerala Backwaters', titleHi: 'केरला बैकवाटर', location: 'Alleppey, Kerala', locationHi: 'एलेप्पी, केरला' },
    { url: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800', title: 'Taj Mahal', titleHi: 'ताज महल', location: 'Agra, UP', locationHi: 'आगरा, उत्तर प्रदेश' },
    { url: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800', title: 'Jaisalmer Fort', titleHi: 'जैसलमेर किला', location: 'Rajasthan', locationHi: 'राजस्थान' },
    { url: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=800', title: 'Manali Valley', titleHi: 'मनाली घाटी', location: 'Himachal Pradesh', locationHi: 'हिमाचल प्रदेश' },
    { url: 'https://images.unsplash.com/photo-1609920658906-8223bd289001?w=800', title: 'Rishikesh Ganga', titleHi: 'ऋषिकेश गंगा', location: 'Uttarakhand', locationHi: 'उत्तराखंड' },
];

interface TravelGalleryProps {
    title?: string;
}

const TravelGallery: React.FC<TravelGalleryProps> = ({ title }) => {
    const { language } = useTravel();
    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    const displayTitle = title || (language === 'hi' ? 'यात्रा गैलरी' : 'Travel Gallery');

    const openLightbox = (index: number) => setSelectedImage(index);
    const closeLightbox = () => setSelectedImage(null);
    const goNext = () => setSelectedImage(prev => prev !== null ? (prev + 1) % GALLERY_IMAGES.length : 0);
    const goPrev = () => setSelectedImage(prev => prev !== null ? (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length : 0);

    const getTitle = (img: typeof GALLERY_IMAGES[0]) => language === 'hi' ? img.titleHi : img.title;
    const getLocation = (img: typeof GALLERY_IMAGES[0]) => language === 'hi' ? img.locationHi : img.location;

    return (
        <section className="py-16 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        ✨ {displayTitle}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        {language === 'hi'
                            ? 'हमारे यात्रियों द्वारा कैप्चर की गई खूबसूरत जगहें देखें। अपनी अगली यात्रा के लिए प्रेरणा पाएं!'
                            : 'Explore breathtaking destinations captured by our travelers. Get inspired for your next adventure!'}
                    </p>
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {GALLERY_IMAGES.map((image, index) => (
                        <div
                            key={index}
                            onClick={() => openLightbox(index)}
                            className={`relative overflow-hidden rounded-2xl cursor-pointer group ${index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                                }`}
                            style={{ aspectRatio: index === 0 ? '1' : '1' }}
                        >
                            <img
                                src={image.url}
                                alt={getTitle(image)}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="font-bold text-lg">{getTitle(image)}</h3>
                                <p className="text-sm text-white/80 flex items-center gap-1">
                                    <MapPin size={14} /> {getLocation(image)}
                                </p>
                            </div>
                            {/* Hover overlay */}
                            <div className="absolute inset-0 border-4 border-transparent group-hover:border-white/50 rounded-2xl transition-all duration-300" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {selectedImage !== null && (
                <div
                    className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
                    onClick={closeLightbox}
                >
                    <button
                        onClick={closeLightbox}
                        className="absolute top-4 right-4 text-white hover:text-gray-300 p-2 z-50"
                    >
                        <X size={32} />
                    </button>

                    <button
                        onClick={(e) => { e.stopPropagation(); goPrev(); }}
                        className="absolute left-4 bg-white/20 hover:bg-white/30 p-3 rounded-full z-50"
                    >
                        <ChevronLeft size={32} className="text-white" />
                    </button>

                    <div className="max-w-5xl max-h-[80vh] mx-4" onClick={(e) => e.stopPropagation()}>
                        <img
                            src={GALLERY_IMAGES[selectedImage].url}
                            alt={getTitle(GALLERY_IMAGES[selectedImage])}
                            className="max-w-full max-h-[70vh] object-contain rounded-lg"
                        />
                        <div className="text-center mt-4 text-white">
                            <h3 className="text-xl font-bold">{getTitle(GALLERY_IMAGES[selectedImage])}</h3>
                            <p className="text-white/70">{getLocation(GALLERY_IMAGES[selectedImage])}</p>
                        </div>
                    </div>

                    <button
                        onClick={(e) => { e.stopPropagation(); goNext(); }}
                        className="absolute right-4 bg-white/20 hover:bg-white/30 p-3 rounded-full z-50"
                    >
                        <ChevronRight size={32} className="text-white" />
                    </button>

                    {/* Image counter */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 px-4 py-2 rounded-full text-white text-sm">
                        {selectedImage + 1} / {GALLERY_IMAGES.length}
                    </div>
                </div>
            )}
        </section>
    );
};

export default TravelGallery;
