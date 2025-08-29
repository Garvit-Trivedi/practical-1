import React from 'react';
import { Shield, CheckCircle, AlertTriangle, Users } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Home = ({ onStartClick }) => {
  const { theme, getThemeClasses } = useTheme();
  const themeClasses = getThemeClasses();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-20 pb-32 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <div className={`inline-flex items-center px-4 py-2 ${theme === 'blue' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'} rounded-full text-sm font-medium mb-6`}>
              <Shield className="h-4 w-4 mr-2" />
              Trusted Fact-Checking Platform
            </div>
            <h1 className={`text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r ${theme === 'blue' ? 'from-gray-900 via-blue-700 to-indigo-600' : 'from-gray-900 via-orange-700 to-red-600'} bg-clip-text text-transparent leading-tight`}>
              Verify Truth,
              <br />
              Fight Misinformation
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Cyberli empowers you to fact-check any URL, text, or claim with advanced AI analysis. 
              Get instant verification results and make informed decisions.
            </p>
          </div>
          
          <button
            onClick={onStartClick}
            className={`group ${themeClasses.gradient} ${themeClasses.gradientHover} text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300`}
          >
            <span className="flex items-center">
              Start Fact-Checking
              <Shield className="ml-2 h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
            </span>
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How Cyberli Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our advanced system analyzes content across multiple dimensions to provide 
              comprehensive fact-checking results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className={`group p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border ${themeClasses.border}`}>
              <div className={`w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Instant Verification</h3>
              <p className="text-gray-600 leading-relaxed">
                Get immediate results on the credibility and safety of any URL or text content 
                with our real-time analysis engine.
              </p>
            </div>

            <div className={`group p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border ${themeClasses.border}`}>
              <div className={`w-12 h-12 ${theme === 'blue' ? 'bg-gradient-to-r from-blue-400 to-indigo-500' : 'bg-gradient-to-r from-orange-400 to-red-500'} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <AlertTriangle className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Risk Assessment</h3>
              <p className="text-gray-600 leading-relaxed">
                Our AI evaluates potential risks, misinformation patterns, and safety concerns 
                to protect you from harmful content.
              </p>
            </div>

            <div className={`group p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border ${themeClasses.border}`}>
              <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Community Driven</h3>
              <p className="text-gray-600 leading-relaxed">
                Powered by a network of verified sources and community contributions 
                for comprehensive fact-checking coverage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className={`${themeClasses.gradient} rounded-3xl p-12 text-white text-center`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Trusted by Thousands
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold mb-2">10K+</div>
                <div className="text-orange-100">Fact Checks Completed</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">95%</div>
                <div className={`${theme === 'blue' ? 'text-blue-100' : 'text-orange-100'}`}>Accuracy Rate</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className={`${theme === 'blue' ? 'text-blue-100' : 'text-orange-100'}`}>Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
