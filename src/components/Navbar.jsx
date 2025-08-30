import React, { useState } from "react";
import { Shield, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = ({ currentPage, onPageChange, isAuthenticated }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home", show: true },
    { id: "main", label: "Fact Check", show: isAuthenticated },
    { id: "features", label: "Features", show: true },
    { id: "about", label: "About", show: true },
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/40 border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => onPageChange("home")}
          >
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="p-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg shadow-md"
            >
              <Shield className="h-6 w-6 text-white" />
            </motion.div>
            <span className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform">
              Cyberli
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems
              .filter((item) => item.show)
              .map((item) => (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    currentPage === item.id
                      ? "text-blue-700"
                      : "text-gray-700 hover:text-blue-600"
                  }`}
                >
                  {item.label}
                  {/* Underline effect */}
                  <span
                    className={`absolute left-0 -bottom-1 w-full h-0.5 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full scale-x-0 transition-transform duration-300 ${
                      currentPage === item.id ? "scale-x-100" : "group-hover:scale-x-100"
                    }`}
                  ></span>
                </button>
              ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation with animation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="md:hidden py-4 border-t border-gray-200 bg-white/70 backdrop-blur-xl rounded-b-2xl shadow-lg"
            >
              <div className="flex flex-col space-y-2">
                {navItems
                  .filter((item) => item.show)
                  .map((item) => (
                    <motion.button
                      key={item.id}
                      whileHover={{ x: 5 }}
                      onClick={() => {
                        onPageChange(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`px-3 py-2 rounded-lg text-sm font-medium text-left transition-all duration-200 ${
                        currentPage === item.id
                          ? "bg-blue-100 text-blue-700"
                          : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      }`}
                    >
                      {item.label}
                    </motion.button>
                  ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
