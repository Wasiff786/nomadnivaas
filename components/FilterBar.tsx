import React, { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useTravel } from '../contexts/TravelContext';
import { Region, Category } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

const FilterBar: React.FC = () => {
  const { filters, setFilters, resetFilters } = useTravel();
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const updateFilter = (key: keyof typeof filters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const toggleArrayFilter = (key: 'regions' | 'categories', value: string) => {
    setFilters(prev => {
      const arr = prev[key] as string[];
      return {
        ...prev,
        [key]: arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value]
      };
    });
  };

  const REGIONS: Region[] = ['Kashmir', 'Goa', 'Ladakh', 'Kerala', 'Rajasthan', 'North East', 'International'];
  const CATEGORIES: Category[] = ['Adventure', 'Family', 'Honeymoon', 'Luxury', 'Weekend'];

  return (
    <div className="sticky top-[68px] z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 py-4 shadow-sm">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-4 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full lg:w-96 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-purple transition-colors" size={20} />
          <input
            type="text"
            placeholder="Search destinations, tags..."
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple transition-all outline-none text-sm"
          />
        </div>

        {/* Desktop Quick Filters */}
        <div className="hidden lg:flex items-center space-x-2 overflow-x-auto no-scrollbar max-w-2xl">
          {REGIONS.slice(0, 5).map(r => (
            <button
              key={r}
              onClick={() => toggleArrayFilter('regions', r)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                filters.regions.includes(r) 
                  ? 'bg-brand-purple text-white shadow-lg shadow-brand-purple/30' 
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-purple/50'
              }`}
            >
              {r}
            </button>
          ))}
          <div className="w-px h-6 bg-gray-300 mx-2"></div>
          <select 
            className="bg-transparent text-sm font-medium text-gray-700 outline-none cursor-pointer hover:text-brand-purple"
            value={filters.sortBy}
            onChange={(e) => updateFilter('sortBy', e.target.value)}
          >
            <option value="relevance">Relevance</option>
            <option value="priceLowHigh">Price: Low to High</option>
            <option value="priceHighLow">Price: High to Low</option>
          </select>
        </div>

        {/* Mobile Filter Toggle */}
        <button 
          className="lg:hidden flex items-center space-x-2 text-sm font-bold text-brand-black"
          onClick={() => setShowMobileFilters(!showMobileFilters)}
        >
          <SlidersHorizontal size={18} />
          <span>Filters</span>
        </button>

        {/* Clear Filters */}
        {(filters.regions.length > 0 || filters.categories.length > 0 || filters.search) && (
          <button 
            onClick={resetFilters}
            className="hidden lg:flex items-center text-xs text-red-500 hover:underline font-medium"
          >
            <X size={14} className="mr-1" /> Clear All
          </button>
        )}
      </div>

      {/* Expanded Filters Area (Mobile/Desktop) */}
      <AnimatePresence>
        {showMobileFilters && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-100 mt-4 bg-gray-50 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <h4 className="text-xs font-bold uppercase text-gray-400 mb-3 tracking-wider">Regions</h4>
                <div className="flex flex-wrap gap-2">
                  {REGIONS.map(r => (
                    <button
                      key={r}
                      onClick={() => toggleArrayFilter('regions', r)}
                      className={`px-3 py-1 rounded-md text-xs font-medium border ${
                        filters.regions.includes(r) ? 'bg-brand-purple text-white border-brand-purple' : 'bg-white border-gray-200 text-gray-600'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-xs font-bold uppercase text-gray-400 mb-3 tracking-wider">Categories</h4>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(c => (
                    <button
                      key={c}
                      onClick={() => toggleArrayFilter('categories', c)}
                      className={`px-3 py-1 rounded-md text-xs font-medium border ${
                        filters.categories.includes(c) ? 'bg-brand-orange text-white border-brand-orange' : 'bg-white border-gray-200 text-gray-600'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

               <div>
                <h4 className="text-xs font-bold uppercase text-gray-400 mb-3 tracking-wider">Duration</h4>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-sm text-gray-600">
                    <input type="radio" name="duration" checked={filters.duration === 'all'} onChange={() => updateFilter('duration', 'all')} className="accent-brand-purple"/>
                    <span>Any</span>
                  </label>
                  <label className="flex items-center space-x-2 text-sm text-gray-600">
                    <input type="radio" name="duration" checked={filters.duration === 'short'} onChange={() => updateFilter('duration', 'short')} className="accent-brand-purple"/>
                    <span>1-3 Days (Short)</span>
                  </label>
                  <label className="flex items-center space-x-2 text-sm text-gray-600">
                    <input type="radio" name="duration" checked={filters.duration === 'medium'} onChange={() => updateFilter('duration', 'medium')} className="accent-brand-purple"/>
                    <span>4-7 Days (Medium)</span>
                  </label>
                  <label className="flex items-center space-x-2 text-sm text-gray-600">
                    <input type="radio" name="duration" checked={filters.duration === 'long'} onChange={() => updateFilter('duration', 'long')} className="accent-brand-purple"/>
                    <span>8+ Days (Long)</span>
                  </label>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FilterBar;