import React, { useState } from 'react';
import { useTheme } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import HomePage from './components/Home';
import MainPage from './components/Main';
import FeaturesPage from './components/Features';
import AboutPage from './components/About';
import AuthModal from './components/AuthModal';

function App() {
  const { getThemeClasses } = useTheme();
  const themeClasses = getThemeClasses();
  const [currentPage, setCurrentPage] = useState('home');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleStartClick = () => {
    if (isAuthenticated) {
      setCurrentPage('main');
    } else {
      setShowAuthModal(true);
    }
  };

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setShowAuthModal(false);
    setCurrentPage('main');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onStartClick={handleStartClick} />;
      case 'main':
        return <MainPage />;
      case 'features':
        return <FeaturesPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage onStartClick={handleStartClick} />;
    }
  };

  return (
    <div className={`min-h-screen ${themeClasses.background}`}>
      <Navbar 
        currentPage={currentPage} 
        onPageChange={setCurrentPage}
        isAuthenticated={isAuthenticated}
      />
      {renderCurrentPage()}

      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)}
          onAuthSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
}

export default App;
