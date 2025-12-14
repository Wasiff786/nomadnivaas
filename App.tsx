import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Profile from './pages/Profile';
import PackageDetails from './pages/PackageDetails';
import LoginModal from './components/LoginModal';
import AIChatbot from './components/AIChatbot';
import CustomCursor from './components/CustomCursor';
import ScrollToTop from './components/ScrollToTop';
import { TravelProvider, useTravel } from './contexts/TravelContext';
import { ThemeProvider } from './contexts/ThemeContext';

// Inner component to access context
const AppContent: React.FC = () => {
  const { user } = useTravel();
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  // Show optional login popup on first visit (only once per session)
  useEffect(() => {
    const hasSeenPrompt = sessionStorage.getItem('hasSeenLoginPrompt');
    if (!user.isAuthenticated && !hasSeenPrompt) {
      // Show after a short delay for better UX
      const timer = setTimeout(() => {
        setShowLoginPrompt(true);
        sessionStorage.setItem('hasSeenLoginPrompt', 'true');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [user.isAuthenticated]);

  return (
    <>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen dark:bg-gray-900 transition-colors">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/package/:id" element={<PackageDetails language="en" />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
        </div>
      </Router>

      {/* Optional Initial Login Popup */}
      <LoginModal isOpen={showLoginPrompt} onClose={() => setShowLoginPrompt(false)} />

      {/* AI Chatbot - Bottom Right */}
      <AIChatbot />

      {/* Custom Cursor for Desktop */}
      <CustomCursor />
    </>
  );
};

const App: React.FC = () => {
  return (
    <TravelProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </TravelProvider>
  );
};

export default App;