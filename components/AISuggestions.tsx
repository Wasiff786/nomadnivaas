import React, { useState, useMemo } from 'react';
import { Sparkles, ArrowRight, X, Check } from 'lucide-react';
import { useTravel } from '../contexts/TravelContext';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { TravelPreferences, BudgetRange, TravelPreference, TravelType, DurationPreference, TravelPackage } from '../types';
import { PACKAGES } from '../constants';

const AISuggestions: React.FC = () => {
  const { filteredPackages, language } = useTravel();
  const [isExpanded, setIsExpanded] = useState(true); // Always visible
  const [showPreferences, setShowPreferences] = useState(true); // Form always visible - main USP
  const [preferences, setPreferences] = useState<TravelPreferences>({
    budget: null,
    preferences: [],
    travelType: null,
    duration: null,
  });
  const [hasSubmitted, setHasSubmitted] = useState(false);

  // Hindi translations for this component
  const t = language === 'hi' ? {
    aiTitle: 'AI पावर्ड सुझाव',
    aiSubtitle: 'अपनी पसंद बताएं और पर्सनलाइज़्ड पैकेज सुझाव पाएं',
    budgetRange: 'बजट रेंज',
    optional: '(वैकल्पिक)',
    selectMultiple: '(कई चुनें)',
    travelPreferences: 'यात्रा पसंद',
    travelType: 'यात्रा प्रकार',
    duration: 'अवधि',
    cancel: 'रद्द करें',
    getRecommendations: 'सुझाव पाएं',
    hide: 'छुपाएं',
    getStarted: 'शुरू करें',
    days: 'दिन',
    perfectMatch: 'परफेक्ट मैच!',
    basedOn: 'आपकी पसंद के अनुसार',
    viewDetails: 'विवरण देखें',
  } : {
    aiTitle: 'AI-Powered Recommendations',
    aiSubtitle: 'Tell us your preferences and get personalized package suggestions',
    budgetRange: 'Budget Range',
    optional: '(Optional)',
    selectMultiple: '(Select multiple)',
    travelPreferences: 'Travel Preferences',
    travelType: 'Travel Type',
    duration: 'Duration Preference',
    cancel: 'Cancel',
    getRecommendations: 'Get Recommendations',
    hide: 'Hide',
    getStarted: 'Get Started',
    days: 'Days',
    perfectMatch: 'Perfect Match!',
    basedOn: 'Based on your preferences',
    viewDetails: 'View Details',
  };

  const BUDGET_RANGES: { value: BudgetRange; label: string; min: number; max: number }[] = [
    { value: 'under-10k', label: '₹10K से कम', min: 0, max: 10000 },
    { value: '10k-25k', label: '₹10K - ₹25K', min: 10000, max: 25000 },
    { value: '25k-50k', label: '₹25K - ₹50K', min: 25000, max: 50000 },
    { value: '50k-plus', label: '₹50K+', min: 50000, max: 1000000 },
  ];

  const TRAVEL_PREFERENCES: TravelPreference[] = [
    'Nature', 'Adventure', 'Beach', 'Culture', 'Food', 'Wildlife', 'Mountains', 'Spiritual'
  ];

  const TRAVEL_TYPES: TravelType[] = ['Solo', 'Couple', 'Family', 'Group'];
  const DURATION_PREFS: DurationPreference[] = ['1-3', '4-7', '8-plus'];

  const togglePreference = (pref: TravelPreference) => {
    setPreferences(prev => ({
      ...prev,
      preferences: prev.preferences.includes(pref)
        ? prev.preferences.filter(p => p !== pref)
        : [...prev.preferences, pref]
    }));
  };

  const handleSubmit = () => {
    if (preferences.budget || preferences.preferences.length > 0 || preferences.travelType || preferences.duration) {
      setHasSubmitted(true);
      setShowPreferences(false);
      // Save to localStorage for persistence
      try {
        localStorage.setItem('nomad_preferences', JSON.stringify(preferences));
      } catch (e) {
        console.warn('Could not save preferences');
      }
    }
  };

  const handleReset = () => {
    setPreferences({
      budget: null,
      preferences: [],
      travelType: null,
      duration: null,
    });
    setHasSubmitted(false);
    try {
      localStorage.removeItem('nomad_preferences');
    } catch (e) {
      console.warn('Could not clear preferences');
    }
  };

  // Load preferences from localStorage on mount
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem('nomad_preferences');
      if (saved) {
        const parsed = JSON.parse(saved);
        setPreferences(parsed);
        setHasSubmitted(true);
      }
    } catch (e) {
      // Ignore
    }
  }, []);

  // Matching logic - use packages from Firestore via context
  const { packages } = useTravel();
  const suggestions = useMemo(() => {
    if (!hasSubmitted) return [];

    let matched: TravelPackage[] = [...packages];

    // Filter by budget
    if (preferences.budget) {
      const budgetRange = BUDGET_RANGES.find(b => b.value === preferences.budget);
      if (budgetRange) {
        matched = matched.filter(pkg =>
          pkg.priceBase >= budgetRange.min && pkg.priceBase <= budgetRange.max
        );
      }
    }

    // Filter by travel preferences (match tags/category)
    if (preferences.preferences.length > 0) {
      matched = matched.filter(pkg => {
        return preferences.preferences.some(pref =>
          pkg.tags.some(tag => tag.toLowerCase().includes(pref.toLowerCase())) ||
          pkg.category.toLowerCase().includes(pref.toLowerCase())
        );
      });
    }

    // Filter by duration
    if (preferences.duration) {
      if (preferences.duration === '1-3') {
        matched = matched.filter(pkg => pkg.durationDays >= 1 && pkg.durationDays <= 3);
      } else if (preferences.duration === '4-7') {
        matched = matched.filter(pkg => pkg.durationDays >= 4 && pkg.durationDays <= 7);
      } else if (preferences.duration === '8-plus') {
        matched = matched.filter(pkg => pkg.durationDays >= 8);
      }
    }

    // Sort by rating and reviews, then take top 6
    const sorted = matched
      .sort((a, b) => {
        const scoreA = a.rating * 10 + (a.reviewsCount / 100);
        const scoreB = b.rating * 10 + (b.reviewsCount / 100);
        return scoreB - scoreA;
      })
      .slice(0, 6);

    // Generate reasons for each match
    return sorted.map(pkg => {
      const reasons: string[] = [];

      if (preferences.budget) {
        const budgetRange = BUDGET_RANGES.find(b => b.value === preferences.budget);
        reasons.push(`Matches your ${budgetRange?.label} budget`);
      }

      const matchedPrefs = preferences.preferences.filter(pref =>
        pkg.tags.some(tag => tag.toLowerCase().includes(pref.toLowerCase())) ||
        pkg.category.toLowerCase().includes(pref.toLowerCase())
      );
      if (matchedPrefs.length > 0) {
        reasons.push(`Perfect for ${matchedPrefs[0].toLowerCase()} lovers`);
      }

      if (preferences.travelType) {
        if (preferences.travelType === 'Family' && pkg.category === 'Family') {
          reasons.push('Ideal for family trips');
        } else if (preferences.travelType === 'Couple' && pkg.category === 'Honeymoon') {
          reasons.push('Perfect for couples');
        }
      }

      if (!reasons.length) {
        reasons.push('Highly rated by travelers');
      }

      return {
        pkg,
        reason: reasons[0]
      };
    });
  }, [preferences, hasSubmitted]);

  if (!isExpanded) {
    return (
      <div className="bg-gradient-to-r from-brand-purple/5 to-brand-orange/5 border border-brand-purple/20 rounded-3xl p-6 mb-12">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-brand-purple/10 p-2 rounded-xl">
              <Sparkles className="text-brand-purple" size={20} />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-brand-black">AI-Powered Recommendations</h3>
              <p className="text-sm text-gray-500">Get personalized package suggestions</p>
            </div>
          </div>
          <button
            onClick={() => setIsExpanded(true)}
            className="px-6 py-3 bg-brand-purple text-white rounded-full font-bold hover:bg-brand-purple/90 transition-colors"
          >
            Get Started
          </button>
        </div>
      </div>
    );
  }

  if (!hasSubmitted) {
    return (
      <div className="bg-gradient-to-r from-brand-purple/5 to-brand-orange/5 border border-brand-purple/20 rounded-3xl p-8 mb-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-brand-purple/10 p-2 rounded-xl">
              <Sparkles className="text-brand-purple" size={24} />
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-brand-black">{t.aiTitle}</h3>
              <p className="text-sm text-gray-500">{t.aiSubtitle}</p>
            </div>
          </div>
          <button
            onClick={() => setShowPreferences(!showPreferences)}
            className="px-6 py-3 bg-brand-purple text-white rounded-full font-bold hover:bg-brand-purple/90 transition-colors"
          >
            {showPreferences ? t.hide : t.getStarted}
          </button>
        </div>

        <AnimatePresence>
          {showPreferences && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-white rounded-2xl p-6 space-y-8 border border-gray-100">
                {/* Budget Selection */}
                <div>
                  <label className="block text-sm font-bold text-brand-black mb-3">
                    {t.budgetRange} <span className="text-gray-400 font-normal">{t.optional}</span>
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {BUDGET_RANGES.map(range => (
                      <button
                        key={range.value}
                        onClick={() => setPreferences(prev => ({ ...prev, budget: range.value }))}
                        className={`px-4 py-3 rounded-xl border-2 font-medium transition-all ${preferences.budget === range.value
                          ? 'border-brand-purple bg-brand-purple/10 text-brand-purple'
                          : 'border-gray-200 text-gray-600 hover:border-brand-purple/50'
                          }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Travel Preferences */}
                <div>
                  <label className="block text-sm font-bold text-brand-black mb-3">
                    {t.travelPreferences} <span className="text-gray-400 font-normal">{t.selectMultiple}</span>
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {TRAVEL_PREFERENCES.map(pref => (
                      <button
                        key={pref}
                        onClick={() => togglePreference(pref)}
                        className={`px-4 py-2 rounded-full border-2 font-medium transition-all flex items-center space-x-2 ${preferences.preferences.includes(pref)
                          ? 'border-brand-orange bg-brand-orange/10 text-brand-orange'
                          : 'border-gray-200 text-gray-600 hover:border-brand-orange/50'
                          }`}
                      >
                        {preferences.preferences.includes(pref) && <Check size={16} />}
                        <span>{pref}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Travel Type */}
                <div>
                  <label className="block text-sm font-bold text-brand-black mb-3">
                    {t.travelType} <span className="text-gray-400 font-normal">{t.optional}</span>
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {TRAVEL_TYPES.map(type => (
                      <button
                        key={type}
                        onClick={() => setPreferences(prev => ({ ...prev, travelType: type }))}
                        className={`px-4 py-3 rounded-xl border-2 font-medium transition-all ${preferences.travelType === type
                          ? 'border-brand-teal bg-brand-teal/10 text-brand-teal'
                          : 'border-gray-200 text-gray-600 hover:border-brand-teal/50'
                          }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-bold text-brand-black mb-3">
                    {t.duration} <span className="text-gray-400 font-normal">{t.optional}</span>
                  </label>
                  <div className="flex gap-3">
                    {DURATION_PREFS.map(dur => (
                      <button
                        key={dur}
                        onClick={() => setPreferences(prev => ({ ...prev, duration: dur }))}
                        className={`px-6 py-3 rounded-xl border-2 font-medium transition-all ${preferences.duration === dur
                          ? 'border-brand-yellow bg-brand-yellow/10 text-brand-yellow'
                          : 'border-gray-200 text-gray-600 hover:border-brand-yellow/50'
                          }`}
                      >
                        {dur === '1-3' ? `1-3 ${t.days}` : dur === '4-7' ? `4-7 ${t.days}` : `8+ ${t.days}`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <button
                    onClick={() => setShowPreferences(false)}
                    className="text-gray-500 hover:text-brand-black font-medium"
                  >
                    {t.cancel}
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="px-8 py-3 bg-brand-purple text-white rounded-full font-bold hover:bg-brand-purple/90 transition-colors flex items-center space-x-2"
                  >
                    <span>{t.getRecommendations}</span>
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Show results
  return (
    <div className="bg-gradient-to-r from-brand-purple/5 to-brand-orange/5 border border-brand-purple/20 rounded-3xl p-8 mb-12">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Sparkles className="text-brand-purple" size={24} />
          <h3 className="font-display font-bold text-xl text-brand-black">Recommended for You</h3>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            className="text-sm text-gray-500 hover:text-brand-black font-medium flex items-center space-x-1"
          >
            <X size={16} />
            <span>Reset</span>
          </button>
          <button
            onClick={() => setIsExpanded(false)}
            className="text-sm text-gray-500 hover:text-brand-black font-medium"
          >
            Hide
          </button>
        </div>
      </div>

      {suggestions.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
          <p className="text-gray-500 mb-4">No matching packages found with your preferences.</p>
          <p className="text-sm text-gray-400 mb-6">Try adjusting your preferences to see more options.</p>
          <button
            onClick={handleReset}
            className="px-6 py-2 bg-brand-purple text-white rounded-full font-medium hover:bg-brand-purple/90 transition-colors"
          >
            Reset & Try Again
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {suggestions.map(({ pkg, reason }) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col group"
            >
              <div className="relative h-48 rounded-xl overflow-hidden mb-4">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-brand-purple">
                  {pkg.region}
                </div>
              </div>

              <h4 className="font-bold text-lg text-brand-black mb-2 line-clamp-1">{pkg.title}</h4>
              <p className="text-sm text-brand-purple font-medium mb-3 flex items-center space-x-1">
                <Sparkles size={14} />
                <span>{reason}</span>
              </p>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">{pkg.shortDescription}</p>

              <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
                <div>
                  <span className="text-xs text-gray-400">Starting from</span>
                  <p className="text-xl font-bold text-brand-black">₹{pkg.priceBase.toLocaleString()}</p>
                </div>
                <Link
                  to={`/package/${pkg.id}`}
                  className="px-4 py-2 bg-brand-purple text-white rounded-full text-sm font-bold hover:bg-brand-purple/90 transition-colors flex items-center space-x-1"
                >
                  <span>View</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AISuggestions;
