import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useStore } from './store/useStore';
import { allMockProperties } from './data/mockData';

// Components
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import NotFound from './components/NotFound';
import AuthModal from './components/AuthModal';
import EmptyState from './components/EmptyState';

function App() {
  const { isLoading, setLoading, theme, properties } = useStore();
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Initialize app
  useEffect(() => {
    // Simulate app initialization
    const initApp = async () => {
      // Set properties from mock data
      useStore.setState({ properties: allMockProperties });
      
      // Simulate loading time
      await new Promise(resolve => setTimeout(resolve, 2000));
      setLoading(false);
    };

    initApp();
  }, [setLoading]);

  // Apply theme classes to body
  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />;
  }

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      theme === 'light' 
        ? 'bg-gray-50 text-gray-900' 
        : theme === 'dark'
        ? 'bg-gray-900 text-gray-100'
        : 'bg-black text-white'
    }`}>
      <Router>
        <AnimatePresence mode="wait">
          <Navbar />
          
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/browse" element={
              <div className="pt-16">
                <HomePage />
              </div>
            } />
            <Route path="/favorites" element={
              <div className="pt-16">
                <EmptyState 
                  title="No Favorites Yet"
                  description="Start exploring properties and save your favorites to see them here."
                  action={{
                    label: "Browse Properties",
                    onClick: () => window.location.href = "/"
                  }}
                />
              </div>
            } />
            <Route path="/chat" element={
              <div className="pt-16">
                <EmptyState 
                  title="No Messages"
                  description="Your conversations with landlords will appear here once you start chatting."
                />
              </div>
            } />
            <Route path="/profile" element={
              <div className="pt-16">
                <EmptyState 
                  title="Profile Coming Soon"
                  description="User profile management features are being developed."
                />
              </div>
            } />
            <Route path="/post" element={
              <div className="pt-16">
                <EmptyState 
                  title="Post Property"
                  description="Property posting form is being developed for landlords."
                />
              </div>
            } />
            <Route path="*" element={<NotFound />} />
          </Routes>

          <AuthModal 
            isOpen={showAuthModal} 
            onClose={() => setShowAuthModal(false)} 
          />
        </AnimatePresence>
      </Router>
    </div>
  );
}

export default App;