import React, { useState } from 'react';
import { Search, Link, Type, Shield, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Main = () => {
  const { theme, getThemeClasses } = useTheme();
  const themeClasses = getThemeClasses();
  const [inputType, setInputType] = useState('url');
  const [inputValue, setInputValue] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleCheck = async () => {
    if (!inputValue.trim()) return;
    
    setIsAnalyzing(true);
    setResult(null);

    // Simulate analysis
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Simulate result
    const isSafe = Math.random() > 0.3;
    setResult({
      isSafe,
      confidence: Math.floor(Math.random() * 30 + 70),
      details: isSafe 
        ? "This content appears to be from a credible source with no apparent misinformation."
        : "This content contains potential misinformation or suspicious elements.",
      riskFactors: isSafe 
        ? ["Verified domain", "Credible sources cited", "No suspicious patterns"]
        : ["Unverified claims", "Suspicious domain", "Potential bias detected"]
    });
    setIsAnalyzing(false);
  };

  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={`text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r ${theme === 'blue' ? 'from-blue-600 to-indigo-600' : 'from-orange-600 to-red-600'} bg-clip-text text-transparent`}>
            Fact Check Anything
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Enter a URL or paste text to verify its authenticity and safety. 
            Our AI will analyze the content and provide detailed insights.
          </p>
        </div>

        {/* Input Section */}
        <div className={`bg-white rounded-2xl shadow-xl p-8 mb-8 border ${themeClasses.border}`}>
          {/* Type Selector */}
          <div className="flex mb-6">
            <button
              onClick={() => setInputType('url')}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all mr-4 ${
                inputType === 'url'
                  ? `${theme === 'blue' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Link className="h-4 w-4 mr-2" />
              URL
            </button>
            <button
              onClick={() => setInputType('text')}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all ${
                inputType === 'text'
                  ? `${theme === 'blue' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Type className="h-4 w-4 mr-2" />
              Text
            </button>
          </div>

          {/* Input Field */}
          <div className="relative mb-6">
            {inputType === 'url' ? (
              <input
                type="url"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Enter URL to fact-check (e.g., https://example.com/article)"
                className={`w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 ${theme === 'blue' ? 'focus:ring-blue-500 focus:border-blue-500' : 'focus:ring-orange-500 focus:border-orange-500'} outline-none text-lg`}
              />
            ) : (
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Paste text content to fact-check..."
                className={`w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 ${theme === 'blue' ? 'focus:ring-blue-500 focus:border-blue-500' : 'focus:ring-orange-500 focus:border-orange-500'} outline-none text-lg min-h-32 resize-y`}
              />
            )}
          </div>

          {/* Check Button */}
          <button
            onClick={handleCheck}
            disabled={!inputValue.trim() || isAnalyzing}
            className={`w-full ${themeClasses.gradient} ${themeClasses.gradientHover} text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
          >
            {isAnalyzing ? (
              <span className="flex items-center justify-center">
                <Clock className="animate-spin h-5 w-5 mr-2" />
                Analyzing...
              </span>
            ) : (
              <span className="flex items-center justify-center">
                <Search className="h-5 w-5 mr-2" />
                Check Now
              </span>
            )}
          </button>
        </div>

        {/* Results Section */}
        {(isAnalyzing || result) && (
          <div className={`bg-white rounded-2xl shadow-xl p-8 border ${themeClasses.border}`}>
            <h3 className={`text-2xl font-bold text-gray-900 mb-6 flex items-center`}>
              <Shield className={`h-6 w-6 mr-2 ${themeClasses.primary}`} />
              Analysis Results
            </h3>

            {isAnalyzing ? (
              <div className="flex flex-col items-center py-12">
                <div className={`animate-spin rounded-full h-16 w-16 border-b-2 ${theme === 'blue' ? 'border-blue-500' : 'border-orange-500'} mb-4`}></div>
                <p className="text-gray-600">Analyzing content for credibility and safety...</p>
              </div>
            ) : result ? (
              <div className="space-y-6">
                {/* Safety Indicator */}
                <div className={`p-6 rounded-xl border-2 ${
                  result.isSafe 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-red-50 border-red-200'
                }`}>
                  <div className="flex items-center mb-4">
                    {result.isSafe ? (
                      <CheckCircle className="h-8 w-8 text-green-500 mr-3" />
                    ) : (
                      <AlertCircle className="h-8 w-8 text-red-500 mr-3" />
                    )}
                    <div>
                      <h4 className={`text-xl font-bold ${
                        result.isSafe ? 'text-green-700' : 'text-red-700'
                      }`}>
                        {result.isSafe ? 'Safe Content' : 'Potentially Unsafe'}
                      </h4>
                      <p className={`text-sm ${
                        result.isSafe ? 'text-green-600' : 'text-red-600'
                      }`}>
                        Confidence: {result.confidence}%
                      </p>
                    </div>
                  </div>
                  <p className={`${result.isSafe ? 'text-green-700' : 'text-red-700'}`}>
                    {result.details}
                  </p>
                </div>

                {/* Risk Factors */}
                <div>
                  <h5 className="text-lg font-semibold text-gray-900 mb-3">
                    {result.isSafe ? 'Positive Indicators' : 'Risk Factors'}
                  </h5>
                  <ul className="space-y-2">
                    {result.riskFactors.map((factor, index) => (
                      <li key={index} className="flex items-center text-gray-600">
                        <div className={`w-2 h-2 rounded-full mr-3 ${
                          result.isSafe ? 'bg-green-400' : 'bg-red-400'
                        }`}></div>
                        {factor}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};

export default Main;
