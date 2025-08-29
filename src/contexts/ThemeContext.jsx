import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('orange');

  useEffect(() => {
    const savedTheme = localStorage.getItem('cyberli-theme');
    if (savedTheme && (savedTheme === 'orange' || savedTheme === 'blue')) {
      setTheme(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'orange' ? 'blue' : 'orange';
    setTheme(newTheme);
    localStorage.setItem('cyberli-theme', newTheme);
  };

  const getThemeClasses = () => {
    if (theme === 'blue') {
      return {
        primary: 'text-blue-600',
        secondary: 'text-blue-500',
        accent: 'text-blue-700',
        gradient: 'bg-gradient-to-r from-blue-500 to-indigo-600',
        gradientHover: 'hover:from-blue-600 hover:to-indigo-700',
        background: 'bg-[#FFDEAD]',
        cardBg: 'bg-white/80',
        border: 'border-blue-100',
        text: 'text-gray-900',
        textSecondary: 'text-gray-600'
      };
    }

    // Orange theme (default)
    return {
      primary: 'text-orange-600',
      secondary: 'text-orange-500',
      accent: 'text-red-600',
      gradient: 'bg-gradient-to-r from-orange-500 to-red-500',
      gradientHover: 'hover:from-orange-600 hover:to-red-600',
      background: 'bg-[#FFDEAD]',
      cardBg: 'bg-white/80',
      border: 'border-orange-100',
      text: 'text-gray-900',
      textSecondary: 'text-gray-600'
    };
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, getThemeClasses }}>
      {children}
    </ThemeContext.Provider>
  );
};
export default ThemeContext;