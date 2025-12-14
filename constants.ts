import { TravelPackage, Region, Category } from './types';

const REGIONS: Region[] = ['Kashmir', 'Goa', 'Ladakh', 'Kerala', 'Himachal', 'Rajasthan', 'Uttarakhand', 'North East', 'International'];
const CATEGORIES: Category[] = ['Adventure', 'Family', 'Honeymoon', 'Budget', 'Luxury', 'Weekend', 'Nature', 'Spiritual'];
const TAGS_POOL = ['Scenic', 'Relaxing', 'Trekking', 'Culture', 'Food', 'Offbeat', 'Popular', 'Snow', 'Beach', 'Desert'];

// Helper to generate deterministic data
const generatePackages = (count: number): TravelPackage[] => {
  const packages: TravelPackage[] = [];

  for (let i = 1; i <= count; i++) {
    const region = REGIONS[i % REGIONS.length];
    const category = CATEGORIES[i % CATEGORIES.length];
    const basePrice = 5000 + ((i * 839) % 45000); // Deterministic pseudo-random price
    const duration = 3 + (i % 10);

    // Deterministic image seed based on ID to ensure it stays same on reload
    const image = `https://picsum.photos/seed/nomad_${i}/800/600`;

    // Generate gallery array with 5-8 images (deterministic)
    const galleryCount = 5 + (i % 4); // 5-8 images per package
    const gallery: string[] = [];
    for (let j = 1; j <= galleryCount; j++) {
      gallery.push(`https://picsum.photos/seed/nomad_${i}_gallery_${j}/800/600`);
    }

    packages.push({
      id: `pkg_${i}`,
      title: `${region} ${category} Escape ${i}`,
      region,
      category,
      shortDescription: `Experience the best of ${region} with this curated ${category.toLowerCase()} journey.`,
      longDescription: `Embark on an unforgettable ${duration}-day journey through ${region}. This ${category} package is designed for travelers seeking authentic experiences. Includes premium stays, guided tours, and local culinary delights.`,
      priceBase: basePrice,
      durationDays: duration,
      rating: 4.0 + ((i % 10) / 10),
      reviewsCount: 20 + (i * 3),
      image,
      gallery,
      tags: [
        category,
        TAGS_POOL[i % TAGS_POOL.length],
        TAGS_POOL[(i + 3) % TAGS_POOL.length]
      ],
      amenities: ['Hotel', 'Breakfast', 'Transfer', 'Guide'],
      itinerary: [
        { day: 1, title: 'Arrival', desc: 'Welcome and transfer to hotel.' },
        { day: 2, title: 'Sightseeing', desc: 'Full day city tour.' },
        { day: 3, title: 'Adventure', desc: 'Special activity and leisure time.' }
      ]
    });
  }
  return packages;
};

export const PACKAGES = generatePackages(50);

export const TRANSLATIONS = {
  en: {
    heroTitle: "Explore the World Your Way",
    heroSubtitle: "Curated travel experiences designed for modern explorers.",
    heroTagline: "Discover Your Next Adventure",
    searchPlaceholder: "Search destinations, packages, experiences...",
    aiVibe: "What's your vibe?",
    aiPrompt: "Tell us how you want to feel, and let AI curate the perfect destination.",
    aiButton: "Get Suggestion",
    days: "Days",
    reviews: "Reviews",
    itinerary: "Itinerary",
    perPerson: "Per Person",
    bookNow: "Book Now",
    explorePackages: "Explore Packages",
    destinations: "Destinations",
    popularDestinations: "Popular Destinations",
    discoverAmazing: "Discover Amazing Destinations",
    showing: "Showing",
    of: "of",
    packages: "Packages",
    loadMore: "Load More Packages",
    noPackages: "No packages found matching your criteria.",
    resetFilters: "Reset Filters",
    stayUpdated: "Stay Updated with Travel Deals",
    subscribe: "Subscribe",
    enterEmail: "Enter your email",
    subscribeDesc: "Get exclusive deals, travel tips, and destination guides.",
    allRights: "All rights reserved",
    profile: "Profile",
    wishlist: "Wishlist",
    signOut: "Sign Out",
    signedInAs: "Signed in as",
    logIn: "Log In",
    signUp: "Sign Up",
    welcome: "Welcome to NomadNivaas",
    signInToSave: "Sign in to save your favorite trips!",
    continueGoogle: "Continue with Google",
    maybeLater: "Maybe later",
    // Additional translations
    howItWorks: "How It Works",
    planningMadeEasy: "Planning your dream vacation has never been easier.",
    searchStep: "Search",
    searchStepDesc: "Browse packages or use smart search",
    selectStep: "Select & Customize",
    selectStepDesc: "Choose dates and customize itinerary",
    bookStep: "Book & Pay",
    bookStepDesc: "Secure booking with easy payment",
    travelStep: "Travel & Enjoy",
    travelStepDesc: "Pack bags and make memories",
    whatTravelersSay: "What Our Travelers Say",
    whyChooseUs: "Why Choose NomadNivaas?",
    bestPrices: "Best Prices",
    support247: "24/7 Support",
    easyBooking: "Easy Booking",
    securePayment: "Secure Payments",
    faq: "FAQ",
    faqTitle: "Frequently Asked Questions",
    specialDeals: "Special Deals & Offers",
    limitedTime: "Limited Time Offers",
    aiRecommendations: "AI-Powered Recommendations",
    aiDesc: "Tell us your preferences and get personalized suggestions",
    planCustomTrip: "Plan Your Custom Trip",
    budgetRange: "Budget Range",
    travelPreferences: "Travel Preferences",
    travelType: "Travel Type",
    durationPref: "Duration Preference",
    getRecommendations: "Get Recommendations",
    myBookings: "My Bookings",
    noBookings: "No bookings yet",
    startExploring: "Start Exploring",
    travelGallery: "Travel Gallery",
    openInMaps: "Open in Google Maps"
  },
  hi: {
    heroTitle: "दुनिया को अपने तरीके से एक्सप्लोर करें",
    heroSubtitle: "आधुनिक यात्रियों के लिए क्यूरेटेड यात्राएं।",
    heroTagline: "अपना अगला एडवेंचर खोजें",
    searchPlaceholder: "गंतव्य, पैकेज खोजें...",
    aiVibe: "आपका मूड क्या है?",
    aiPrompt: "हमें बताएं कि आप कैसा महसूस करना चाहते हैं।",
    aiButton: "सुझाव प्राप्त करें",
    days: "दिन",
    reviews: "समीक्षाएं",
    itinerary: "यात्रा कार्यक्रम",
    perPerson: "प्रति व्यक्ति",
    bookNow: "अभी बुक करें",
    explorePackages: "पैकेज एक्सप्लोर करें",
    destinations: "गंतव्य",
    popularDestinations: "लोकप्रिय गंतव्य",
    discoverAmazing: "अद्भुत गंतव्य खोजें",
    showing: "दिखा रहा है",
    of: "में से",
    packages: "पैकेज",
    loadMore: "और पैकेज लोड करें",
    noPackages: "कोई पैकेज नहीं मिला।",
    resetFilters: "फ़िल्टर रीसेट करें",
    stayUpdated: "यात्रा ऑफ़र से अपडेट रहें",
    subscribe: "सब्सक्राइब करें",
    enterEmail: "ईमेल दर्ज करें",
    subscribeDesc: "विशेष ऑफ़र और यात्रा गाइड प्राप्त करें।",
    allRights: "सर्वाधिकार सुरक्षित",
    profile: "प्रोफ़ाइल",
    wishlist: "विशलिस्ट",
    signOut: "साइन आउट",
    signedInAs: "के रूप में साइन इन",
    logIn: "लॉग इन",
    signUp: "साइन अप",
    welcome: "NomadNivaas में आपका स्वागत है",
    signInToSave: "पसंदीदा यात्राएं सेव करने के लिए साइन इन करें!",
    continueGoogle: "Google से जारी रखें",
    maybeLater: "बाद में",
    // Additional Hindi translations
    howItWorks: "कैसे करें",
    planningMadeEasy: "अपनी सपनों की छुट्टी योजना बनाना कभी इतना आसान नहीं था।",
    searchStep: "खोजें",
    searchStepDesc: "पैकेज ब्राउज़ करें या स्मार्ट सर्च करें",
    selectStep: "चुनें और कस्टमाइज़ करें",
    selectStepDesc: "तारीखें चुनें और यात्रा कार्यक्रम कस्टमाइज़ करें",
    bookStep: "बुक करें और भुगतान करें",
    bookStepDesc: "आसान भुगतान के साथ सुरक्षित बुकिंग",
    travelStep: "यात्रा करें और आनंद लें",
    travelStepDesc: "बैग पैक करें और यादें बनाएं",
    whatTravelersSay: "हमारे यात्री क्या कहते हैं",
    whyChooseUs: "NomadNivaas क्यों चुनें?",
    bestPrices: "सर्वश्रेष्ठ कीमतें",
    support247: "24/7 सहायता",
    easyBooking: "आसान बुकिंग",
    securePayment: "सुरक्षित भुगतान",
    faq: "सामान्य प्रश्न",
    faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
    specialDeals: "विशेष ऑफर",
    limitedTime: "सीमित समय के ऑफर",
    aiRecommendations: "AI-संचालित सुझाव",
    aiDesc: "अपनी पसंद बताएं और व्यक्तिगत सुझाव पाएं",
    planCustomTrip: "कस्टम ट्रिप प्लान करें",
    budgetRange: "बजट रेंज",
    travelPreferences: "यात्रा पसंद",
    travelType: "यात्रा प्रकार",
    durationPref: "अवधि पसंद",
    getRecommendations: "सुझाव प्राप्त करें",
    myBookings: "मेरी बुकिंग",
    noBookings: "अभी कोई बुकिंग नहीं",
    startExploring: "एक्सप्लोर करना शुरू करें",
    travelGallery: "यात्रा गैलरी",
    openInMaps: "Google Maps में खोलें"
  }
};