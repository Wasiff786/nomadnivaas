import React, { useState } from 'react';
import { Mountain, Search, User, Heart, LogOut, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTravel } from '../contexts/TravelContext';
import { motion, AnimatePresence } from 'framer-motion';
import { signInWithGoogle } from '../services/authService';

import { useTheme } from '../contexts/ThemeContext';
import { Languages, Moon, Sun } from 'lucide-react';

// Extended Header Component
const Header: React.FC = () => {
  const { user, login, logout, filters, setFilters, language, setLanguage } = useTravel(); // Assuming language is in TravelContext now
  const { theme, toggleTheme } = useTheme();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const handleGoogleSignIn = async () => {
    try {
      setIsSigningIn(true);
      await signInWithGoogle();
    } catch (error) {
      console.error('Sign in error:', error);
      alert('Failed to sign in. Please try again.');
    } finally {
      setIsSigningIn(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 h-[68px] flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="bg-brand-black dark:bg-brand-purple text-white p-1.5 rounded-lg group-hover:bg-brand-purple transition-colors">
            <Mountain size={20} strokeWidth={2.5} />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-brand-black dark:text-white">NomadNivaas</span>
        </Link>

        {/* Desktop Search Bar (Persistent) */}
        <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder={language === 'en' ? "Search packages..." : "पैकेज खोजें..."}
            className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-sm focus:bg-white dark:focus:bg-gray-700 outline-none focus:ring-2 focus:ring-brand-purple/20 transition-all dark:text-gray-200"
            value={filters.search}
            onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-3">

          {/* Theme Toggle */}
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors">
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Language Toggle */}
          <button
            onClick={() => setLanguage(prev => prev === 'en' ? 'hi' : 'en')}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors flex items-center font-bold text-xs"
          >
            <Languages size={18} className="mr-1" />
            {language?.toUpperCase()}
          </button>

          {!user.isAuthenticated ? (
            <div className="flex items-center space-x-3">
              <button
                onClick={handleGoogleSignIn}
                disabled={isSigningIn}
                className="text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-brand-black dark:hover:text-white disabled:opacity-50 hidden sm:block"
              >
                {isSigningIn ? '...' : (language === 'en' ? 'Log In' : 'लॉग इन')}
              </button>
              <button
                onClick={handleGoogleSignIn}
                disabled={isSigningIn}
                className="px-4 py-2 bg-brand-black dark:bg-brand-purple text-white rounded-full text-sm font-semibold hover:bg-brand-purple dark:hover:bg-brand-purple/80 transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {isSigningIn ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <span>{language === 'en' ? 'Sign Up' : 'साइन अप'}</span>
                )}
              </button>
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center space-x-2 p-1 pr-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
              >
                <div className="w-8 h-8 bg-brand-purple text-white rounded-full flex items-center justify-center font-bold text-xs">
                  {user.name.charAt(0)}
                </div>
                <span className="text-sm font-semibold hidden sm:block dark:text-gray-200">{user.name.split(' ')[0]}</span>
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 z-50"
                  >
                    <div className="px-4 py-2 border-b border-gray-50 dark:border-gray-800 mb-1">
                      <p className="text-xs text-gray-500">Signed in as</p>
                      <p className="text-sm font-bold text-brand-black dark:text-white truncate">{user.name}</p>
                    </div>

                    <Link to="/profile" onClick={() => setIsProfileOpen(false)} className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center">
                      <User size={16} className="mr-2" /> Profile
                    </Link>
                    <Link to="/profile?tab=wishlist" onClick={() => setIsProfileOpen(false)} className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center justify-between">
                      <div className="flex items-center"><Heart size={16} className="mr-2" /> Wishlist</div>
                      <span className="bg-brand-gray dark:bg-gray-700 text-xs px-2 py-0.5 rounded-full">{user.wishlist.length}</span>
                    </Link>

                    <div className="border-t border-gray-50 dark:border-gray-800 mt-1 pt-1">
                      <button onClick={logout} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center">
                        <LogOut size={16} className="mr-2" /> Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;