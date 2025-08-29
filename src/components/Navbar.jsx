import React, { useState } from 'react';
import { Shield, Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Navbar = ({ currentPage, onPageChange, isAuthenticated }) => {
  const { theme, toggleTheme, getThemeClasses } = useTheme();
  const themeClasses = getThemeClasses();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', show: true },
    { id: 'main', label: 'Fact Check', show: isAuthenticated },
    { id: 'features', label: 'Features', show: true },
    { id: 'about', label: 'About', show: true },
  ];

  return (
    <nav className={`sticky top-0 z-50 backdrop-blur-md ${themeClasses.cardBg} border-b ${themeClasses.border}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => onPageChange('home')}
          >
            <div className={`p-2 ${themeClasses.gradient} rounded-lg`}>
              <Shield className="h-6 w-6 text-white" />
            </div>
            <span className={`text-xl font-bold bg-gradient-to-r ${theme === 'blue' ? 'from-blue-600 to-indigo-600' : 'from-orange-600 to-red-600'} bg-clip-text text-transparent`}>
              Cyberli
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.filter(item => item.show).map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPage === item.id
                    ? `${theme === 'blue' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`
                    : `text-gray-600 ${theme === 'blue' ? 'hover:text-blue-600 hover:bg-blue-50' : 'hover:text-orange-600 hover:bg-orange-50'}`
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all duration-200 ${theme === 'blue' ? 'text-blue-600 hover:bg-blue-50' : 'text-orange-600 hover:bg-orange-50'}`}
              title={`Switch to ${theme === 'blue' ? 'orange' : 'blue'} theme`}
            >
              {theme === 'blue' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg text-gray-600 ${theme === 'blue' ? 'hover:bg-blue-50 hover:text-blue-600' : 'hover:bg-orange-50 hover:text-orange-600'}`}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className={`md:hidden py-4 border-t ${themeClasses.border}`}>
            <div className="flex flex-col space-y-2">
              {navItems.filter(item => item.show).map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onPageChange(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 text-left ${
                    currentPage === item.id
                      ? `${theme === 'blue' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`
                      : `text-gray-600 ${theme === 'blue' ? 'hover:text-blue-600 hover:bg-blue-50' : 'hover:text-orange-600 hover:bg-orange-50'}`
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={toggleTheme}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 text-left flex items-center ${theme === 'blue' ? 'text-blue-600 hover:bg-blue-50' : 'text-orange-600 hover:bg-orange-50'}`}
              >
                {theme === 'blue' ? <Sun className="h-4 w-4 mr-2" /> : <Moon className="h-4 w-4 mr-2" />}
                {theme === 'blue' ? 'Light Theme' : 'Dark Theme'}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
